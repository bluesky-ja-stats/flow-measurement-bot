import fs from 'fs'
import path from 'path'
import url from 'url'
import { Bot } from "../bot.js"
import { createLogger, type Logger } from "./logger.js"

export const setupCmd = (bot: Bot, logger: Logger) => {
  logger.info('Registering command...')
  process.stdin.on('data', async (data) => {
    const cmd = (data.toString()).split(' ').map(v => v.trim()).filter(v => v !== '')
    for (let i = cmd.length; i > 0; i--) {
      const fullPath = path.join(import.meta.dirname, `../cmds/${cmd.slice(0, i).join('/')}${path.parse(import.meta.filename).ext}`)
      if (fs.existsSync(fullPath)) {
        const event = (await import(url.pathToFileURL(fullPath).href)).default as (bot: Bot, logger: Logger, args: string[]) => Promise<void>
        await event(bot, createLogger(['Runner', 'Commander'].concat(cmd.slice(0, i))), cmd.slice(i))
        return
      }
    }
    logger.error(`command not found`)
  })
  logger.info('Commands has been registered!')
}
