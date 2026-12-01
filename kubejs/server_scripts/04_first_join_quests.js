// ProgTech Server Script 04: Auto-open the Welcome Quest on a player's first join
// Uses FTB Quests' `/ftbquests open_book <quest_id>` command after a brief delay so the
// client finishes syncing quest data before the GUI opens.

const FIRST_JOIN_QUEST_STAGE = 'progtech_welcome_quest_opened'
const WELCOME_QUEST_ID = '1000000000000005' // Chapter 0: "Solo-Friendly & Co-op Ready"

PlayerEvents.loggedIn(event => {
  const { player, server } = event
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
