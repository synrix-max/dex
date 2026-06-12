const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

async function RandomMeme() {
    const res = await fetch("https://meme-api.com/gimme");

    if (!res.ok) {
        throw new Error("Failed to fetch meme");
    }

    const json = await res.json();

    return {
        title: json.title || "Unknown",
        url: json.postLink || json.url,
        image: json.url || null,
        author: json.author || "Unknown"
    }
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName("random-meme")
        .setDescription("Get a random meme"),

    async execute(interaction) {
        await interaction.deferReply();

        try {
            const meme = await RandomMeme();
            const embed = new EmbedBuilder()
                .setTitle(meme.title)
                .setURL(meme.url)
                .setAuthor({ name: meme.author })
                .setImage(meme.image)
                .setFooter({ text: "Powered by meme-api.com" });

            await interaction.editReply({ embeds: [embed] });
        } catch (err) {
            console.error(err);
            await interaction.editReply("Something went wrong while fetching meme.");
        }
    }
}