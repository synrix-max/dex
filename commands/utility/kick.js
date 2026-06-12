const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName("kick")
        .setDescription("Select a member and Kick them.")
        .addUserOption((option) =>
            option
                .setName("target")
                .setDescription("The member to kick")
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

    async execute(interaction) {
        const user = await interaction.options.getUser('target');
        const member = await interaction.guild.members.cache.get(user.id);

        if (!member) {
            return interaction.reply({
                content: 'User not found in this server.',
                flags: MessageFlags.Ephemeral
            })
        }
        if (user.id == interaction.user.id) {
            return interaction.reply({
                content: 'You cannot kick yourself.',
                flags: MessageFlags.Ephemeral
            })
        }
        if (!member.kickable) {
            return interaction.reply({
                content: 'I cannot Kick this user.',
                flags: MessageFlags.Ephemeral
            })
        }

        try {
            await member.ban({
                reason: `Kicked by ${interaction.user.tag}`
            })

            await interaction.reply(`Successfully kicked ${user.tag}`)

        } catch (err) {
            console.error(err);
            await interaction.reply({
                content: 'Failed to kick the user.',
                flags: MessageFlags.Ephemeral
            })
        }
    }
}