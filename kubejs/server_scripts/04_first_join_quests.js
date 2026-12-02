// ProgTech Server Script 04: Version banner, `/progtech` version command & First-Join Welcome Quest
// Uses FTB Quests' `/ftbquests open_book <quest_id>` command after a brief delay so the
// client finishes syncing quest data before the GUI opens.

const FIRST_JOIN_QUEST_STAGE = 'progtech_welcome_quest_opened'
const WELCOME_QUEST_ID = '1000000000000005' // Chapter 0: "Solo-Friendly & Co-op Ready"

ServerEvents.commandRegistry(event => {
  const { commands: Commands } = event
  event.register(
    Commands.literal('progtech')
      .then(
        Commands.literal('version').executes(ctx => {
          const ver = global.PROGTECH_VERSION || '0.1.0'
          const mc = global.PROGTECH_MC_VERSION || '1.21.1'
          ctx.source.sendSuccess(
            () => Component.of(`§6§l[ProgTech] §eModpack v${ver} §8• §bMinecraft ${mc} §8• §7NeoForge`),
            false
          )
          return 1
        })
      )
      .executes(ctx => {
        const ver = global.PROGTECH_VERSION || '0.1.0'
        const mc = global.PROGTECH_MC_VERSION || '1.21.1'
        ctx.source.sendSuccess(
          () => Component.of(`§6§l[ProgTech] §eModpack v${ver} §8• §bMinecraft ${mc} §8• §7Use §f/progtech version §7anytime`),
          false
        )
        return 1
      })
  )
})

PlayerEvents.loggedIn(event => {
  const { player, server } = event
  const ver = global.PROGTECH_VERSION || '0.1.0'

  // Subtle single-line pack version indicator on world/server join
  player.tell(`§6§l[ProgTech §ev${ver}§6§l] §7Welcome! Check your Quest Book for tier milestones.`)

  if (player.stages.has(FIRST_JOIN_QUEST_STAGE)) return

  player.stages.add(FIRST_JOIN_QUEST_STAGE)
  const playerUuid = player.uuid

  // Wait 40 ticks (~2s) so ClientQuestFile finishes syncing on first world load
  server.scheduleInTicks(40, () => {
    const target = server.playerList.getPlayer(playerUuid)
    if (target) {
      server.runCommandSilent(`execute as ${target.username} run ftbquests open_book ${WELCOME_QUEST_ID}`)
    }
  })
})
