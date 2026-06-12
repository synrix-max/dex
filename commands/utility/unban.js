const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName("unban")
        .setDescription("Unban a user by ID")
        .addStringOption((option) =>
            option
                .setName("userid")
                .setDescription("ID of the user to unban")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

    async execute(interaction) {
        const userId = interaction.options.getString('userid');

        try {
            await interaction.guild.members.unban(userId);

            await interaction.reply(`Successfully ubnaed user with ID : ${userId}`)
        } catch (err) {
            await interaction.reply({
                content: 'Failed to unban user. Make sure the ID is correct and the user is banned.',
                flags: 64
            })
        }
    }
}