const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Select a member and ban them.')
        .addUserOption((option) =>
            option
                .setName('target')
                .setDescription('The member to ban')
                .setRequired(true)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

    async execute(interaction) {
        const user = interaction.options.getUser('target');
        const member = interaction.guild.members.cache.get(user.id);

        if (!member) {
            return interaction.reply({
                content: 'User not found in this server.', flags: MessageFlags.Ephemeral
            })
        }

        if (user.id == interaction.user.id) {
            return interaction.reply({
                content: 'You cannot ban yourself.', flags: MessageFlags.Ephemeral
            })
        }

        if (!member.bannable) {
            return interaction.reply({
                content: 'I Cannot ban this user.', flags: MessageFlags.Ephemeral
            })
        }

        try {
            await member.ban({
                reason: `Banned by ${interaction.user.tag}`
            })

            await interaction.reply(`Successfully banned ${user.tag}`)
        } catch (err) {
            console.error(err);
            await interaction.reply({ content: 'Failed to ban the user.', flags: MessageFlags.Ephemeral })
        }
    }
};