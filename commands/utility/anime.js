const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

async function RandomAnime() {
    const res = await fetch("https://api.jikan.moe/v4/random/anime");
    const json = await res.json();

    const anime = json?.data || {};
    return {
        title: anime.title_english || anime.title || "Unknown",
        episodes: anime.episodes ?? "Unknown",
        rating: anime.rating || "Unknown",
        score: anime.score ?? "N/A",
        genres: anime.genres?.map(g => g.name).join(", ") || "Unknown",
        image: anime.images?.webp?.large_image_url || anime.images?.jpg?.image_url || null,
        url: anime.url
    }
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName("random-anime").setDescription("Get a random anime recommendation"),

    async execute(interaction) {
        await interaction.deferReply(); // to avoid timeout 

        try {
            const anime = await RandomAnime();
            const embed = new EmbedBuilder()
                .setTitle(anime.title)
                .setURL(anime.url)
                .setImage(anime.image)
                .addFields(
                    { name: "Episodes", value: String(anime.episodes), inline: true },
                    { name: "Rating", value: anime.rating, inline: true },
                    { name: "Score", value: String(anime.score), inline: true },
                    { name: "Genres", value: anime.genres, inline: false },
                )
                .setAuthor({ name: "Dex" })
                .setFooter({ text: "Powered by Jikan API" });

            await interaction.editReply({ embeds: [embed] });
        } catch (err) {
            console.error(err);
            await interaction.editReply("Something went wrong while fetching anime.");
        }
    }

}