import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * ProgTech Cross-Platform Prism Launcher Wrapper (Java 21 single-file source).
 *
 * 1. Runs packwiz-installer-bootstrap.jar to sync the latest modpack files.
 * 2. Reads config/progtech/version.txt (synced by packwiz) and updates Prism's
 *    instance.cfg (name, notes, iconKey) plus Prism's global icons/progtech.png
 *    so Prism Launcher always displays the custom ProgTech icon and current version.
 *
 * Usage in Prism Launcher:
 *   PreLaunchCommand:  "$INST_JAVA" progtech-launch.java https://mikemoller.github.io/progtech/pack.toml
 *   PostExitCommand:   "$INST_JAVA" progtech-launch.java --sync-only
 */
public class ProgTechLaunch {
    private static final Pattern VERSION_IN_NAME = Pattern.compile("(?i)\\bv?\\d+\\.\\d+\\.\\d+(?:[-+][\\w.-]+)?\\b");

    public static void main(String[] args) throws Exception {
        boolean syncOnly = args.length > 0 && "--sync-only".equals(args[0]);

        if (!syncOnly) {
            if (args.length == 0) {
                System.err.println("[ProgTech] Missing pack.toml URL argument.");
                System.exit(1);
            }
            String packUrl = args[0];
            String javaBin = System.getenv("INST_JAVA");
            if (javaBin == null || javaBin.isBlank()) {
                javaBin = Path.of(System.getProperty("java.home"), "bin", "java").toString();
            }

            List<String> cmd = new ArrayList<>();
            cmd.add(javaBin);
            cmd.add("-jar");
            cmd.add("packwiz-installer-bootstrap.jar");
            cmd.add(packUrl);
            for (int i = 1; i < args.length; i++) {
                cmd.add(args[i]);
            }

            ProcessBuilder pb = new ProcessBuilder(cmd);
            pb.inheritIO();
            int exit = pb.start().waitFor();
            if (exit != 0) {
                System.err.println("[ProgTech] packwiz-installer-bootstrap exited with code " + exit);
                System.exit(exit);
            }
        }

        try {
            syncPrismMetadata();
        } catch (Exception ex) {
            // Never block game launch if Prism metadata sync hits an unexpected layout
            System.err.println("[ProgTech] Prism metadata sync skipped: " + ex.getMessage());
        }
    }

    private static void syncPrismMetadata() throws IOException {
        Path mcDir = resolveMcDir();
        Path instDir = resolveInstDir(mcDir);
        if (instDir == null) {
            return;
        }

        // 1. Read synced modpack version from config/progtech/version.txt
        String version = "";
        Path versionFile = mcDir.resolve(Paths.get("config", "progtech", "version.txt"));
        if (Files.isRegularFile(versionFile)) {
            version = Files.readString(versionFile, StandardCharsets.UTF_8).trim();
        }

        // 2. Sync custom icon into Prism Launcher's global icons/ directory
        Path srcIcon = mcDir.resolve(Paths.get("config", "progtech", "progtech-icon.png"));
        boolean iconSynced = false;
        if (Files.isRegularFile(srcIcon)) {
            Path instancesRoot = instDir.getParent();
            if (instancesRoot != null && instancesRoot.getParent() != null) {
                Path prismIconsDir = instancesRoot.getParent().resolve("icons");
                if (Files.isDirectory(prismIconsDir) || "instances".equalsIgnoreCase(instancesRoot.getFileName().toString())) {
                    Files.createDirectories(prismIconsDir);
                    Path dstIcon = prismIconsDir.resolve("progtech.png");
                    Files.copy(srcIcon, dstIcon, StandardCopyOption.REPLACE_EXISTING);
                    iconSynced = true;
                }
            }
        }

        // 3. Update instance.cfg (name, notes, iconKey) cleanly while preserving all other keys
        Path cfgPath = instDir.resolve("instance.cfg");
        if (!Files.isRegularFile(cfgPath)) {
            return;
        }

        List<String> lines = Files.readAllLines(cfgPath, StandardCharsets.UTF_8);
        List<String> updated = new ArrayList<>(lines.size() + 2);
        boolean changed = false;
        boolean sawIconKey = false;
        boolean sawNotes = false;

        for (String line : lines) {
            if (line.startsWith("name=") && !version.isEmpty()) {
                String currentName = line.substring("name=".length());
                String nextName = updateNameVersion(currentName, version);
                if (!nextName.equals(currentName)) {
                    changed = true;
                }
                updated.add("name=" + nextName);
            } else if (line.startsWith("iconKey=")) {
                sawIconKey = true;
                String currentKey = line.substring("iconKey=".length()).trim();
                if (iconSynced && (currentKey.isEmpty() || "default".equalsIgnoreCase(currentKey))) {
                    updated.add("iconKey=progtech");
                    changed = true;
                } else {
                    updated.add(line);
                }
            } else if (line.startsWith("notes=") && !version.isEmpty()) {
                sawNotes = true;
                String desiredNotes = "ProgTech v" + version + " (1.21.1 NeoForge) — Auto-updated via Packwiz";
                String currentNotes = line.substring("notes=".length()).trim();
                if (currentNotes.isEmpty() || currentNotes.startsWith("ProgTech v")) {
                    if (!desiredNotes.equals(currentNotes)) {
                        changed = true;
                    }
                    updated.add("notes=" + desiredNotes);
                } else {
                    updated.add(line);
                }
            } else {
                updated.add(line);
            }
        }

        if (iconSynced && !sawIconKey) {
            updated.add("iconKey=progtech");
            changed = true;
        }
        if (!version.isEmpty() && !sawNotes) {
            updated.add("notes=ProgTech v" + version + " (1.21.1 NeoForge) — Auto-updated via Packwiz");
            changed = true;
        }

        if (changed) {
            Files.write(cfgPath, updated, StandardCharsets.UTF_8);
            System.out.println("[ProgTech] Synced Prism Launcher metadata -> ProgTech v" + version);
        }
    }

    private static String updateNameVersion(String currentName, String version) {
        if (currentName == null || currentName.isBlank()) {
            return "ProgTech v" + version;
        }
        Matcher m = VERSION_IN_NAME.matcher(currentName);
        if (m.find()) {
            String prefix = m.group().startsWith("v") || m.group().startsWith("V") ? "v" : "";
            return m.replaceFirst(Matcher.quoteReplacement(prefix + version));
        }
        if (currentName.trim().equalsIgnoreCase("ProgTech")) {
            return "ProgTech v" + version;
        }
        return currentName;
    }

    private static Path resolveMcDir() {
        String envMc = System.getenv("INST_MC_DIR");
        if (envMc != null && !envMc.isBlank()) {
            return Paths.get(envMc).toAbsolutePath().normalize();
        }
        return Paths.get("").toAbsolutePath().normalize();
    }

    private static Path resolveInstDir(Path mcDir) {
        String envInst = System.getenv("INST_DIR");
        if (envInst != null && !envInst.isBlank()) {
            return Paths.get(envInst).toAbsolutePath().normalize();
        }
        Path parent = mcDir.getParent();
        if (parent != null && Files.isRegularFile(parent.resolve("instance.cfg"))) {
            return parent;
        }
        return null;
    }
}
