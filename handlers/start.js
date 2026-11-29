const { Markup } = require('telegraf');
const path = require('path');

const CONTENT = require('../content');
const { registerUser } = require('../db/users');
const { CHANNEL_URL, COOPERATION_URL } = require('../config');

function getMainMenu() {
    return Markup.inlineKeyboard([
        [
            Markup.button.callback(
                'Забрать материалы',
                'materials'
            )
        ],
        [
            Markup.button.url(
                'Telegram',
                CHANNEL_URL
            ),
            Markup.button.url(
                'Сотрудничество',
                COOPERATION_URL
            )
        ],
        [
            Markup.button.url(
                'Тех. помощь',
                'https://t.me/nscapedev'
            )
        ]
    ]);
}

async function startHandler(ctx) {
    try {
        await registerUser(ctx);
    } catch (error) {
        console.error('REGISTER USER ERROR:', error);
    }

    try {
        await ctx.replyWithPhoto(
            `AgACAgIAAxkBAAIZa2sMJCyZGGct5-yFpPorGZaKWgmmAAJnOWsbLQABYUgbbdlSE5hicgEAAwIAA3kAAz0E`,
            
            {
                caption: CONTENT.description,
                ...getMainMenu(),
            }
        );
    } catch (error) {
        console.error('START PHOTO ERROR:', error);

        try {
            await ctx.reply(
                CONTENT.description,
                getMainMenu()
            );
        } catch (fallbackError) {
            console.error('START TEXT ERROR:', fallbackError);
        }
    }
}

module.exports = {
    startHandler,
    getMainMenu
};