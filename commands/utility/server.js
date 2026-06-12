const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder().setName("server_info").setDescription("Provides information on server."),
    async execute(interaction) {
        // await interaction.reply(
        //     `This server is ${interaction.guild.name} and has ${interaction.guild.memberCount} members`
        // )
        await interaction.reply(
            `Alright choom, you’re sittin’ in **${interaction.guild.name}**.\nCrowd size? ${interaction.guild.memberCount} heads strong.\nNot bad… not bad at all.`
        );
    }
}