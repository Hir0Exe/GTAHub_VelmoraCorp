// index.js - Bot de Discord para Velmora Corporation
// Asegúrate de configurar las variables de entorno antes de ejecutar

// Cargar variables de entorno
require("dotenv").config();

const {
    Client, GatewayIntentBits, Partials,
    EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle,
    StringSelectMenuBuilder, Events, SlashCommandBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, AttachmentBuilder, UserSelectMenuBuilder
} = require("discord.js");
const fs = require("fs");
const ini = require("ini");
const cron = require("node-cron");
const { title } = require("process");
const path = require("path");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ],
    partials: [Partials.Message, Partials.Channel, Partials.Reaction]
});


// ===== CONFIG =====
const actividadesFile = "./actividades.ini";
const grafitisFile = "./grafitis.ini";
const advertenciasFile = "./advertencias.ini";
//const rolesExcluidos = ["1426321394706284755"]; // IDs de roles que NO recibirán anuncios

const evidenciasChannelId = "1428524869590581388"; // canal donde se suben evidencias
const logsChannelId = "1428524926654091426"; // canal logs
const actividadesChannelId = ["1414646250736717855"];
//const defensaChannelId = "1383952425626501240"; // canal defensor (reemplaza)
const guildId = "1291602035778650204"; // tu servidor
const completedChannelId = "1414646348204216410"; // actividades completadas

const allowedRoles = [
    "1414633250952974528", 
    "1414638550531702804",
    "1414638395363430622",
    "1414638096221343925",
    "1414638164857065532",
];


const Canvas = require("canvas");


function loadIni(file) {
    if (!fs.existsSync(file)) fs.writeFileSync(file, "");
    return ini.parse(fs.readFileSync(file, "utf-8") || "");
}
function saveIni(file, data) {
    fs.writeFileSync(file, ini.stringify(data));
}

// ===== SCHEDULES DE EJEMPLO =====
const espacios = "https://cdn.discordapp.com/attachments/1428512024878518282/1428522016104910859/content.png?ex=68f4c88d&is=68f3770d&hm=ad995a8178a8977834fd3e3bbf672a21ad8787d819956e7f4e7b6a460d503852&";
const electrico = "https://cdn.discordapp.com/attachments/1428512024878518282/1428520077614907534/content.png?ex=68f4c6bf&is=68f3753f&hm=45fddaf0ff7bb37e1bf787317866be1846502e11f18eebd0f509cb6c870f700d&";
const empresarial ="https://cdn.discordapp.com/attachments/1428512024878518282/1428521880909906000/image.png?ex=68f4c86d&is=68f376ed&hm=231c450d67d22731532daf267653f8ecb636a67fdffd6122254a1fbde74f5586&";
const jardineria = "https://cdn.discordapp.com/attachments/1428512024878518282/1428521088480186408/image.png?ex=68f4c7b0&is=68f37630&hm=dd80f7b3bcf80804d8d509445ef825a30083adffb363e1c2ea131c65ad9115f8&";
const gasolineras = "https://cdn.discordapp.com/attachments/1428512024878518282/1428519757467877588/content.png?ex=68f4c672&is=68f374f2&hm=1a287637140594026c6a71916d280020b1bd32652b22384187a40841e9f66205&";
const rascacielos = "https://cdn.discordapp.com/attachments/1428512024878518282/1428526674168909914/image.png?ex=68f4cce3&is=68f37b63&hm=2f8312465f702255cb812e76ea7e4b728a92d53fe33d292dbe11fce231539769&";
// ===== ACTIVIDADES ========
const actividadesSchedules = [
    {
        title: "Limpieza de espacios públicos #1",
        timeLabel: "00-01hs",
        cron: "0 0 * * *",
        descripcion: "Tenemos un nuevo servicio de limpieza en espacios públicos.\nOrganiza el equipo y deja cada zona en excelentes condiciones.",
        image: espacios,
        puntos: 7,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Limpieza de espacios públicos #2",
        timeLabel: "06-07hs",
        cron: "0 6 * * *",
        descripcion: "Tenemos un nuevo servicio de limpieza en espacios públicos.\nOrganiza el equipo y deja cada zona en excelentes condiciones.",
        image: espacios,
        puntos: 7,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Limpieza de espacios públicos #3",
        timeLabel: "12-13hs",
        cron: "0 12 * * *",
        descripcion: "Tenemos un nuevo servicio de limpieza en espacios públicos.\nOrganiza el equipo y deja cada zona en excelentes condiciones.",
        image: espacios,
        puntos: 7,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Limpieza de espacios públicos #4",
        timeLabel: "21-22hs",
        cron: "0 21 * * *",
        descripcion: "Tenemos un nuevo servicio de limpieza en espacios públicos.\nOrganiza el equipo y deja cada zona en excelentes condiciones.",
        image: espacios,
        puntos: 7,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Restablecimiento electrico #1",
        timeLabel: "03-04hs",
        cron: "0 3 * * *",
        descripcion: "Tenemos un nuevo trabajo de reabastecimiento eléctrico\nVerifica el área y asegúrate de dejar todo funcionando al 100%.",
        image: electrico,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Restablecimiento electrico #2",
        timeLabel: "15-16hs",
        cron: "0 15 * * *",
        descripcion: "Tenemos un nuevo trabajo de reabastecimiento eléctrico\nVerifica el área y asegúrate de dejar todo funcionando al 100%.",
        image: electrico,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Restablecimiento electrico #3",
        timeLabel: "18-19hs",
        cron: "0 18 * * *",
        descripcion: "Tenemos un nuevo trabajo de reabastecimiento eléctrico\nVerifica el área y asegúrate de dejar todo funcionando al 100%.",
        image: electrico,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Restablecimiento electrico #4",
        timeLabel: "20-21hs",
        cron: "0 20 * * *",
        descripcion: "Tenemos un nuevo trabajo de reabastecimiento eléctrico\nVerifica el área y asegúrate de dejar todo funcionando al 100%.",
        image: electrico,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Asesoramiento empresarial #1",
        timeLabel: "01-02hs",
        cron: "0 1 * * *",
        descripcion: "Tenemos un nuevo servicio de asesoramiento empresarial\nAcércate al lugar y entrega toda la información de forma clara y profesional.",
        image: empresarial,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Asesoramiento empresarial #2",
        timeLabel: "10-11hs",
        cron: "0 10 * * *",
        descripcion: "Tenemos un nuevo servicio de asesoramiento empresarial\nAcércate al lugar y entrega toda la información de forma clara y profesional.",
        image: empresarial,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Asesoramiento empresarial #3",
        timeLabel: "13-14hs",
        cron: "0 13 * * *",
        descripcion: "Tenemos un nuevo servicio de asesoramiento empresarial\nAcércate al lugar y entrega toda la información de forma clara y profesional.",
        image: empresarial,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Asesoramiento empresarial #4",
        timeLabel: "19-20hs",
        cron: "0 19 * * *",
        descripcion: "Tenemos un nuevo servicio de asesoramiento empresarial\nAcércate al lugar y entrega toda la información de forma clara y profesional.",
        image: empresarial,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Servicio de jardineria #1",
        timeLabel: "04-05hs",
        cron: "0 4 * * *",
        descripcion: "Tenemos un nuevo servicio de jardinería\nVamos a dejar esas áreas verdes perfectas, revisa y realiza el mantenimiento.",
        image: jardineria,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Servicio de jardineria #2",
        timeLabel: "9-10hs",
        cron: "0 9 * * *",
        descripcion: "Tenemos un nuevo servicio de jardinería\nVamos a dejar esas áreas verdes perfectas, revisa y realiza el mantenimiento.",
        image: jardineria,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Servicio de jardineria #3",
        timeLabel: "22-23hs",
        cron: "0 22 * * *",
        descripcion: "Tenemos un nuevo servicio de jardinería\nVamos a dejar esas áreas verdes perfectas, revisa y realiza el mantenimiento.",
        image: jardineria,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Mantenimiento de gasolineras #1",
        timeLabel: "02-03hs",
        cron: "0 2 * * *",
        descripcion: "Las gasolineras necesitan nuestro servicio\nVamos a dejar todo impecable, revisa y haz el mantenimiento correspondiente.",
        image: gasolineras,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Mantenimiento de gasolineras #2",
        timeLabel: "08-09hs",
        cron: "0 8 * * *",
        descripcion: "Las gasolineras necesitan nuestro servicio\nVamos a dejar todo impecable, revisa y haz el mantenimiento correspondiente.",
        image: gasolineras,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Mantenimiento de gasolineras #3",
        timeLabel: "16-17hs",
        cron: "0 16 * * *",
        descripcion: "Las gasolineras necesitan nuestro servicio\nVamos a dejar todo impecable, revisa y haz el mantenimiento correspondiente.",
        image: gasolineras,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Mantenimiento de gasolineras #4",
        timeLabel: "21-22hs",
        cron: "0 21 * * *",
        descripcion: "Las gasolineras necesitan nuestro servicio\nVamos a dejar todo impecable, revisa y haz el mantenimiento correspondiente.",
        image: gasolineras,
        puntos: 4,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Limpieza de rascacielos #1",
        timeLabel: "01-02hs",
        cron: "0 1 * * *",
        descripcion: "Tenemos un nuevo servicio de limpieza en rascacielos\nPrepara el equipo y asegúrate de dejar cada área impecable y segura.",
        image: rascacielos,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Limpieza de rascacielos #2",
        timeLabel: "07-08hs",
        cron: "0 7 * * *",
        descripcion: "Tenemos un nuevo servicio de limpieza en rascacielos\nPrepara el equipo y asegúrate de dejar cada área impecable y segura.",
        image: rascacielos,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    },
    {
        title: "Limpieza de rascacielos #3",
        timeLabel: "14-15hs",
        cron: "0 14 * * *",
        descripcion: "Tenemos un nuevo servicio de limpieza en rascacielos\nPrepara el equipo y asegúrate de dejar cada área impecable y segura.",
        image: rascacielos,
        puntos: 6,
        durationMs: 3600000,
        channelId: "1414646250736717855"
    }

];

// ===== PROGRAMAR EMBEDS =====
const TZ = "Etc/UTC"; // zona horaria UTC-0
actividadesSchedules.forEach(task => {
    cron.schedule(task.cron, async () => {
        try {
            const channel = client.channels.cache.get(task.channelId);
            if (!channel) return;

            const embed = new EmbedBuilder()
                .setTitle(task.title)
                .setDescription(`${task.descripcion}\n\n⏰ **${task.timeLabel}**\n\nPuntos: **${task.puntos}**`)
                .setImage(task.image)
                .setFooter({
                    text: `Enviado por Velmora Corporation | Pontenciamos el futuro, hoy`,
                    iconURL: "https://cdn.discordapp.com/attachments/1428512024878518282/1428516414897131673/Logo_Velmora.png?ex=68f4c355&is=68f371d5&hm=0bf748f17a7ad43d4d9d6c329df0dc5053db63e6428e6441c67955c6b9d11a1e&"
                })
                .setColor("Blue");

            const buttonId = `completar_${Date.now()}_${task.title}`;
                        const row = new ActionRowBuilder().addComponents(
                            new ButtonBuilder()
                                .setCustomId(buttonId)
                                .setLabel("✅ Marcar como completado")
                                .setStyle(ButtonStyle.Success)
                        );
            
                        // Enviar el mensaje
                        const sentMessage = await channel.send({
                            content: "@everyone ¡Tenemos una nueva actividad!",
                            embeds: [embed],
                            components: [row]
                        });
            
                        // Desactivar el botón después del tiempo indicado (durationMs)
                        setTimeout(async () => {
                            try {
                                // Crear nueva versión del botón desactivado
                                const disabledRow = new ActionRowBuilder().addComponents(
                                    new ButtonBuilder()
                                        .setCustomId(buttonId)
                                        .setLabel("✅ Marcar como completado")
                                        .setStyle(ButtonStyle.Success)
                                        .setDisabled(true)
                                );
            
                                // Editar el mensaje original para desactivar el botón
                                await sentMessage.edit({
                                    components: [disabledRow]
                                });
                            } catch (err) {
                                console.error(`Error desactivando el botón de ${task.title}:`, err);
                            }
                        }, task.durationMs); // ⏱ se desactiva después del tiempo definido (por ejemplo 3600000ms = 1 hora)
            
                    } catch (err) {
                        console.error("Error programando embed:", err);
                    }
                }, { timezone: TZ });
            });


// ===== PENDING STORAGE =====
// pendingByUser: userId -> pending object when waiting for user to upload evidence
// pendingByEvidence: messageId -> pending object when evidence message exists (used by confirm/cancel)
client.pendingByUser = {};
client.pendingByEvidence = {};

// ===== INTERACTIONS (comandos, botones, selects) =====
client.on(Events.InteractionCreate, async (interaction) => {
    try {
        console.log("[DEBUG] Interaction recibida:", interaction.type, interaction.customId || interaction.commandName);
        // ---- Slash commands ----
        if (interaction.isChatInputCommand()) {
            const cmd = interaction.commandName;

            
             if (interaction.isChatInputCommand() && interaction.commandName === "verificacion") {
  const button = new ButtonBuilder()
    .setCustomId("verify")
    .setLabel("Verificarme ✅")
    .setStyle(ButtonStyle.Success);

  const row = new ActionRowBuilder().addComponents(button);

  const reglasEmbed = new EmbedBuilder()
    .setColor("#FFFFFF")
    .setTitle("Bienvenid@s a Velmora Corp")
    .setImage("https://cdn.discordapp.com/attachments/1428512024878518282/1428515012762144822/image.png?ex=68f4c207&is=68f37087&hm=d8e6286fe635f21b2c4c060b294b6ba0a078b40cff938439878432be2ab95d8d&")
    .setDescription(`
# Reglas del Servidor - Velmora Corp

- Todas las interacciones en este servidor deberán mantener un ambiente profesional, respetuoso y alineado con los valores de Velmroa Corp.

- Al ingresar al servidor, se debe utilizar el formato de nombre de usuario "Nombre_Apellido". En caso contrario, se otorgará un plazo de 24 horas para corregirlo; De no hacerlo, se procederá a la expulsión.

- Queda estrictamente prohibido cualquier comentario discriminatorio, ofensivo o inapropiado hacia cualquier persona.

- Las conductas disruptivas, como el trolling o actitudes provocativas, no serán toleradas y serán sancionadas conforme a las normas internas.

- Se espera claridad y respeto en la comunicación, fomentando una correcta interpretación y un ambiente de trabajo colaborativo.

- Es obligatorio respetar la finalidad de cada canal y utilizarlo adecuadamente. El incumplimiento en el uso de los canales podrá derivar en sanciones o expulsión del servidor.
`);

  await interaction.reply({
    embeds: [reglasEmbed],
    components: [row],
  });
}

            if (cmd === "veractividad") {
                const memberRoles = interaction.member.roles.cache.map(r => r.id);
if (!memberRoles.some(r => allowedRoles.includes(r))) {
    return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
}
                const user = interaction.options.getUser("usuario");
                const inicio = interaction.options.getString("inicio") || "N/A";
                const fin = interaction.options.getString("fin") || "N/A";
                const actividadesData = loadIni(actividadesFile);
                const grafitisData = loadIni(grafitisFile);
                const actividades = actividadesData[user.id]?.actividades || 0;
                const grafitis = grafitisData[user.id]?.grafitis || 0;
                await interaction.reply({
                    content: `📊 Actividad de <@${user.id}> entre ${inicio} y ${fin}:\n- ✅ Actividades: **${actividades}**`,
                    ephemeral: true
                });
                return;
            }

            if (interaction.isChatInputCommand() && interaction.commandName === "cerrarticket") {
                 if (!interaction.member.roles.cache.some(r => allowedRoles.includes(r.id))) {
        return interaction.reply({ content: "No tienes permisos.", ephemeral: true });
    }

    const ticketChannel = interaction.channel;
    const guild = interaction.guild;
    const logChannelId = "1428524926654091426"; // Canal de logs

    // Comprobamos que el canal sea un ticket
    if (!ticketChannel.name.startsWith("ticket-")) {
        return interaction.reply({ content: "❌ Este comando solo puede usarse dentro de un ticket.", ephemeral: true });
    }

    await interaction.reply({ content: "🔒 Cerrando ticket...", ephemeral: true });

    try {
        // Obtener mensajes del canal
        const messages = await ticketChannel.messages.fetch({ limit: 100 });
        const transcript = messages
            .sort((a, b) => a.createdTimestamp - b.createdTimestamp)
            .map(m => `[${m.author.tag}] ${m.content}`)
            .join("\n");

        // Guardar transcript en archivo temporal
        const transcriptPath = path.join(__dirname, `transcript-${ticketChannel.id}.txt`);
        fs.writeFileSync(transcriptPath, transcript);
        const firstMessage = (await ticketChannel.messages.fetch({ limit: 1, oldest: true })).first();
const ticketUser = firstMessage ? firstMessage.author : null;
        // Crear embed con info del ticket
        const embed = new EmbedBuilder()
            .setTitle("🎫 Ticket Cerrado")
            .setColor("Orange")
            .addFields(
    { name: "👤 Cerrado por", value: `${interaction.user}`, inline: true },
    { name: "🙍 Usuario del ticket", value: ticketUser ? `${ticketUser}` : "No disponible", inline: true },
    { name: "📝 Motivo", value: interaction.options.getString("motivo") || "No especificado" },
    { name: "📁 Canal", value: `${ticketChannel}` }
            )
            .setTimestamp();

        // Enviar embed y transcript al canal de logs
        const logChannel = guild.channels.cache.get(logChannelId);
        if (logChannel) {
            await logChannel.send({
                embeds: [embed],
                files: [transcriptPath]
            });
        }

        // Eliminar el canal del ticket
        await ticketChannel.delete();

        // Borrar archivo temporal
        fs.unlinkSync(transcriptPath);

    } catch (error) {
        console.error("Error cerrando ticket:", error);
        interaction.followUp({ content: "❌ Hubo un error al cerrar el ticket.", ephemeral: true });
    }
}
 if (interaction.isChatInputCommand() && interaction.commandName === "tickets") {
            if (!interaction.member.roles.cache.some(r => allowedRoles.includes(r.id))) {
        return interaction.reply({ content: "No tienes permiso para enviar el mensaje de tickets.", ephemeral: true });
    }

    const embed = new EmbedBuilder()
        .setColor("#FFFFFF")
        .setTitle("🎫 Bienvenido al sistema de tickets de Velmora Corp.")
        .setDescription("¿Quieres trabajar con nosotros? Envía tu currículum por ticket.\nContacto con Directiva:\n¿Tienes una queja, duda, sugerencia o reclamo?\n ¡Contáctanos!")
        .setThumbnail("https://cdn.discordapp.com/attachments/1428512024878518282/1428517302986477669/image.png")
        .setFooter({ text: "Cúpula Velmora Corp" });

    const selectMenu = new StringSelectMenuBuilder()
        .setCustomId("ticket_select")
        .setPlaceholder("Selecciona el tipo de ticket...")
        .addOptions([
            { label: "Curriculum", value: "Curriculum" },
            { label: "Directiva", value: "Directiva" },
        ]);

    const row = new ActionRowBuilder().addComponents(selectMenu);

    // Enviar mensaje visible para todos
    await interaction.channel.send({ embeds: [embed], components: [row] });
    await interaction.reply({ content: "Mensaje de tickets enviado.", ephemeral: true });
}

           // === /advertir ===
       if (interaction.commandName === "advertir") {
               const memberRoles = interaction.member.roles.cache.map(r => r.id);
       if (!memberRoles.some(r => allowedRoles.includes(r))) {
           return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
       }
           const usuario = interaction.options.getUser("usuario");
           const razon = interaction.options.getString("razon");
           const ejecutor = interaction.user;
           const imagen = interaction.options.getAttachment("imagen"); // si quieres permitir adjuntar imagen
       
           // Cargar y actualizar advertencias
           let data = loadIni(advertenciasFile);
           if (!data[usuario.id]) data[usuario.id] = { advertencias: 0 };
           data[usuario.id].advertencias += 1;
           saveIni(advertenciasFile, data);
       
           const advertenciasTotales = data[usuario.id].advertencias;
       
           // Crear embed
           const embed = new EmbedBuilder()
               .setTitle("⚠️ Nueva Advertencia")
               .setColor("Red")
               .addFields(
                   { name: "👤 Sancionado", value: `<@${usuario.id}>`, inline: true },
                   { name: "🧑‍⚖️ Ejecutor", value: `<@${ejecutor.id}>`, inline: true },
                   { name: "📄 Razón", value: razon },
                   { name: "🔢 Advertencias Totales", value: `${advertenciasTotales}` }
               )
               .setTimestamp();
       
           if (imagen) embed.setImage(imagen.url);
       
           // Canal principal de advertencias
           const warnChannel = interaction.guild.channels.cache.get("1414646958366261388");
           if (warnChannel) await warnChannel.send({ embeds: [embed] });
       
           // Canal de logs
           const logsChannel = interaction.guild.channels.cache.get(logsChannelId);
           if (logsChannel) await logsChannel.send({ embeds: [embed] });
       
           await interaction.reply({
               content: `✅ Se registró una advertencia para <@${usuario.id}> (${advertenciasTotales} total).`,
               ephemeral: true
           });
       }

      if (interaction.commandName === "resetadvertencias") {
        const memberRoles = interaction.member.roles.cache.map(r => r.id);
if (!memberRoles.some(r => allowedRoles.includes(r))) {
    return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
}
    const usuario = interaction.options.getUser("usuario");
    let data = loadIni(advertenciasFile);

    if (!data[usuario.id]) {
        return await interaction.reply({ content: `❌ <@${usuario.id}> no tiene advertencias registradas.`, ephemeral: true });
    }

    data[usuario.id].advertencias = 0;
    saveIni(advertenciasFile, data);

    await interaction.reply({ content: `✅ Las advertencias de <@${usuario.id}> han sido reseteadas.`, ephemeral: true });
}

if (interaction.commandName === "quitaradvertencia") {
    const memberRoles = interaction.member.roles.cache.map(r => r.id);
if (!memberRoles.some(r => allowedRoles.includes(r))) {
    return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
}
    const usuario = interaction.options.getUser("usuario");
    let data = loadIni(advertenciasFile);

    if (!data[usuario.id] || !data[usuario.id].advertencias || data[usuario.id].advertencias <= 0) {
        return await interaction.reply({ 
            content: `❌ <@${usuario.id}> no tiene advertencias para restar.`, 
            ephemeral: true 
        });
    }

    data[usuario.id].advertencias = Math.max(0, data[usuario.id].advertencias - 1);
    saveIni(advertenciasFile, data);

    await interaction.reply({
        content: `✅ Se ha restado 1 advertencia a <@${usuario.id}>. Ahora tiene **${data[usuario.id].advertencias}** advertencia(s).`,
        ephemeral: true
    });
}

// 📌 Reset todas las advertencias
if (interaction.commandName === "resetadvertenciasall") {
    const memberRoles = interaction.member.roles.cache.map(r => r.id);
if (!memberRoles.some(r => allowedRoles.includes(r))) {
    return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
}
    saveIni(advertenciasFile, {}); // sobrescribe todo
    await interaction.reply({ content: "✅ Todas las advertencias han sido reseteadas.", ephemeral: true });

}
        
     if (interaction.commandName === "ranking") {
         const actividadesData = loadIni(actividadesFile);
         const grafitisData = loadIni(grafitisFile);
     
         const guild = interaction.guild;
         const miembros = await guild.members.fetch();
     
         const users = new Map();
     
         for (const [id, data] of Object.entries(actividadesData)) {
             const actividades = parseInt(data.actividades || 0);
             const graffitis = parseInt(grafitisData[id]?.grafitis || 0);
             users.set(id, { actividades, graffitis });
         }
     
         for (const [id, data] of Object.entries(grafitisData)) {
             if (!users.has(id)) {
                 const actividades = parseInt(actividadesData[id]?.actividades || 0);
                 const graffitis = parseInt(data.graffitis || 0);
                 users.set(id, { actividades, graffitis });
             }
         }
     
         // 🔝 Top 5 actividades
         const topActividades = [...users.entries()]
             .sort((a, b) => b[1].actividades - a[1].actividades)
             .slice(0, 5);
     
         const formatUser = (id) => {
             const miembro = miembros.get(id);
             return miembro ? miembro.displayName : `Usuario desconocido (${id})`;
         };

         const medallas = ["🥇", "🥈", "🥉", "4️⃣", "5️⃣"];
     
         const formatActividades = topActividades.length
             ? topActividades
                   .map(
                       ([id, data], i) =>
                           `${medallas[i]} ${formatUser(id)} — Actividades: **${data.actividades}**`
                   )
                   .join("\n")
             : "Nadie tiene actividades registradas aún.";
     
         const embed = new EmbedBuilder()
             .setTitle("🏆 Ranking Top 5")
             .setColor("Gold")
             .setThumbnail("https://cdn.discordapp.com/attachments/1428512024878518282/1428516414897131673/Logo_Velmora.png?ex=68f614d5&is=68f4c355&hm=732591e2be26d71e3381e98aa4c1e2a1ccb601111be3a86bdfc5d75ed5f2a529&")
             .addFields(
                 { name: "👑 Miembros con más actividades", value: formatActividades },
             )
             .setFooter({ text: "Usa /rankingcompleto para ver el ranking completo" })
             .setTimestamp();
     
         await interaction.reply({ embeds: [embed], ephemeral: false });
     }

     // === /rankingcompleto - Genera archivo .txt con todo el ranking ===
     if (interaction.commandName === "rankingcompleto") {
         await interaction.deferReply(); // Puede tardar un poco

         const actividadesData = loadIni(actividadesFile);
         const grafitisData = loadIni(grafitisFile);
     
         const guild = interaction.guild;
         const miembros = await guild.members.fetch();
     
         const users = new Map();
     
         for (const [id, data] of Object.entries(actividadesData)) {
             const actividades = parseInt(data.actividades || 0);
             const graffitis = parseInt(grafitisData[id]?.grafitis || 0);
             users.set(id, { actividades, graffitis });
         }
     
         for (const [id, data] of Object.entries(grafitisData)) {
             if (!users.has(id)) {
                 const actividades = parseInt(actividadesData[id]?.actividades || 0);
                 const graffitis = parseInt(data.graffitis || 0);
                 users.set(id, { actividades, graffitis });
             }
         }
     
         // Ordenar por actividades (de mayor a menor)
         const rankingCompleto = [...users.entries()]
             .sort((a, b) => b[1].actividades - a[1].actividades);

         if (rankingCompleto.length === 0) {
             return interaction.editReply({ content: "❌ No hay actividades registradas aún." });
         }

         const formatUser = (id) => {
             const miembro = miembros.get(id);
             return miembro ? miembro.displayName : `Usuario desconocido (${id})`;
         };

         // Crear contenido del archivo
         const fecha = new Date().toLocaleDateString("es-ES", { 
             day: "2-digit", 
             month: "2-digit", 
             year: "numeric",
             hour: "2-digit",
             minute: "2-digit"
         });

         let contenido = `═══════════════════════════════════════════\n`;
         contenido += `       RANKING COMPLETO - VELMORA CORP\n`;
         contenido += `       Generado: ${fecha}\n`;
         contenido += `═══════════════════════════════════════════\n\n`;
         contenido += `  #  │ NOMBRE                      │ ACTIVIDADES\n`;
         contenido += `─────┼─────────────────────────────┼─────────────\n`;

         rankingCompleto.forEach(([id, data], index) => {
             const posicion = String(index + 1).padStart(3, " ");
             const nombre = formatUser(id).substring(0, 27).padEnd(27, " ");
             const actividades = String(data.actividades).padStart(5, " ");
             contenido += ` ${posicion} │ ${nombre} │ ${actividades}\n`;
         });

         contenido += `─────┴─────────────────────────────┴─────────────\n`;
         contenido += `\nTotal de miembros: ${rankingCompleto.length}\n`;

         // Crear archivo temporal
         const nombreArchivo = `ranking_velmora_${Date.now()}.txt`;
         const rutaArchivo = path.join(__dirname, nombreArchivo);
         fs.writeFileSync(rutaArchivo, contenido, "utf-8");

         // Enviar archivo
         const attachment = new AttachmentBuilder(rutaArchivo, { name: "ranking_completo.txt" });
         
         await interaction.editReply({ 
             content: `📊 **Ranking Completo de Velmora Corp**\nTotal: ${rankingCompleto.length} miembros`,
             files: [attachment] 
         });

         // Eliminar archivo temporal
         fs.unlinkSync(rutaArchivo);
     }



            if (cmd === "forzaractividad") {
                const memberRoles = interaction.member.roles.cache.map(r => r.id);
if (!memberRoles.some(r => allowedRoles.includes(r))) {
    return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
}
                const titulo = interaction.options.getString("titulo");
                const task = actividadesSchedules.find(t => t.title.toLowerCase() === titulo.toLowerCase());
                if (!task) return interaction.reply({ content: "❌ No encontré una actividad con ese título.", ephemeral: true });
                const embed = new EmbedBuilder()
                    .setTitle(task.title)
                    .setDescription(`${task.descripcion}\n\n⏰ **${task.timeLabel}**\n\n Puntos: **${task.puntos}**`)
                    .setImage(task.image)
                    .setColor("Orange");
                const btnId = `completar_${Date.now()}_${task.title}`;
                const row = new ActionRowBuilder().addComponents(
                    new ButtonBuilder().setCustomId(btnId).setLabel("✅ Marcar como completado").setStyle(ButtonStyle.Success)
                );
                await interaction.channel.send({ embeds: [embed], components: [row] });
                await interaction.reply({ content: `⚡ Actividad "${task.title}" enviada.`, ephemeral: true });
                return;
            }



            if (cmd === "resetall") {
                const memberRoles = interaction.member.roles.cache.map(r => r.id);
if (!memberRoles.some(r => allowedRoles.includes(r))) {
    return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
}
                fs.writeFileSync(actividadesFile, "");
                fs.writeFileSync(grafitisFile, "");
                await interaction.reply({ content: "✅ Todas las actividades reseteadas.", ephemeral: true });
                return;
            }

            if (cmd === "resetuser") {
                const memberRoles = interaction.member.roles.cache.map(r => r.id);
if (!memberRoles.some(r => allowedRoles.includes(r))) {
    return interaction.reply({ content: "❌ No tienes permisos para usar este comando.", ephemeral: true });
}
                const user = interaction.options.getUser("usuario");
                const actividadesData = loadIni(actividadesFile);
                const grafitisData = loadIni(grafitisFile);
                actividadesData[user.id] = { actividades: 0 };
                grafitisData[user.id] = { grafitis: 0 };
                saveIni(actividadesFile, actividadesData);
                saveIni(grafitisFile, grafitisData);
                await interaction.reply({ content: `✅ Reseteado <@${user.id}>.`, ephemeral: true });
                return;
            }
        }

        // ---- Buttons ----
        if (interaction.isButton()) {
            const cid = interaction.customId;

             if (cid.startsWith("verify")) {
    const role = interaction.guild.roles.cache.find(r => r.name === "Ciudadano");
    if (!role) return interaction.reply({ content: "❌ No se encontró el rol **Ciudadano**.", ephemeral: true });

    await interaction.member.roles.add(role);
    await interaction.reply({ content: "✅ ¡Has sido verificado correctamente!", ephemeral: true });
  }

            if (cid.startsWith("completar_")) {
    // Crear un UserSelectMenu que permite buscar por nombre
    const menu = new UserSelectMenuBuilder()
        .setCustomId(`selectUsers_${cid}`)
        .setPlaceholder("Busca y selecciona miembros que completaron la actividad")
        .setMinValues(1)
        .setMaxValues(25); // máximo 25 usuarios a la vez

    const row = new ActionRowBuilder().addComponents(menu);

    await interaction.reply({
        content: "Selecciona los miembros que completaron la actividad:",
        components: [row],
        ephemeral: true
    });

    return;
}

            // registrar graffiti
            if (cid === "registrar_graffiti") {
                const menu = new StringSelectMenuBuilder()
                    .setCustomId("graffiti_location")
                    .setPlaceholder("Selecciona la ubicación del graffiti")
                    .addOptions([
                        { label: "Banning", value: "banning" },
                        { label: "Mesa", value: "mesa" },
                        { label: "Aeropuerto", value: "aeropuerto" },
                        { label: "Davis", value: "davis" },
                        { label: "Rancho", value: "rancho" },
                        { label: "Murrieta", value: "murrieta" },
                        { label: "Burro", value: "burro" },
                        { label: "Tataviam", value: "tataviam" },
                        { label: "Puerta", value: "puerta" },
                        { label: "MazeBank", value: "mazebank" },
                        { label: "Chamberlains", value: "chamberlains" },
                        { label: "Strawberry", value: "strawberry" },
                        { label: "Cypress", value: "cypress" },
                        { label: "Elyssian", value: "elyssian" }
                    ]);
                const row = new ActionRowBuilder().addComponents(menu);
                await interaction.reply({ content: "Selecciona la ubicación del graffiti:", components: [row], ephemeral: true });
                return;
            }

            // registrar_defensa -> primer paso: elegir resultado
            if (cid === "registrar_defensa") {
                const resultMenu = new StringSelectMenuBuilder()
                    .setCustomId("defensa_result")
                    .setPlaceholder("Selecciona resultado")
                    .addOptions([
                        { label: "Ganado", value: "ganado" },
                        { label: "Perdido", value: "perdido" }
                    ]);
                const row = new ActionRowBuilder().addComponents(resultMenu);
                await interaction.reply({ content: "Selecciona si fue Ganado o Perdido:", components: [row], ephemeral: true });
                return;
            }

            // cancelar: customId cancel_<evidenceMessageId>
            if (cid.startsWith("cancel_")) {
                const parts = cid.split("_");
                const evId = parts[1];
                // remove any pending for this evidence
                delete client.pendingByEvidence[evId];
                // also attempt to remove any pendingByUser keyed by the same user (if known)
                await interaction.update({ content: "❌ Acción cancelada.", components: [] });
                return;
            }

            // confirm_<evidenceMessageId>
            if (cid.startsWith("confirm_")) {
                const evId = cid.split("_")[1];
                const pending = client.pendingByEvidence[evId];
                if (!pending) {
                    return interaction.reply({ content: "❌ No hay evidencia asociada o ya fue procesada.", ephemeral: true });
                }

                // handle by type
                if (pending.type === "actividad") {
                    // guardar en ini
                    const data = loadIni(actividadesFile);
                    for (const userId of pending.userIds) {
                        if (!data[userId]) data[userId] = { actividades: 0 };
                        data[userId].actividades = parseInt(data[userId].actividades || 0) + 1;
                    }
                    saveIni(actividadesFile, data);

                    // editar mensaje original de actividad para marcar completado y deshabilitar boton
                    try {
    const originalChannel = client.channels.cache.get(pending.activityChannelId);
    if (!originalChannel) throw new Error("Canal de actividad no encontrado.");

    const originalMsg = await originalChannel.messages.fetch(pending.activityMessageId);
    if (originalMsg) {
        const newDescription =
            (originalMsg.embeds[0]?.description || "") +
            `\n\n✅ Completada por: ${pending.userIds.map(u => `<@${u}>`).join(", ")}`;

        const embed = EmbedBuilder.from(originalMsg.embeds[0] || new EmbedBuilder())
            .setDescription(newDescription)
            .setColor("Green");

        // crear fila con botón deshabilitado
        const disabledRow = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId(`completado_${pending.activityMessageId}`)
                .setLabel("✅ Completado")
                .setStyle(ButtonStyle.Success)
                .setDisabled(true)
        );

        await originalMsg.edit({ embeds: [embed], components: [disabledRow] });
    }
} catch (err) {
    console.warn("No se pudo editar el mensaje de actividad original:", err);
}

// Extraer título desde originalButtonId
const originalButtonId = pending.originalButtonId;

// El título viene después del último "_"
const parts = originalButtonId.split("_");
const title = parts.slice(2).join("_"); // Unimos el resto para formar el título completo

// Buscar la actividad correspondiente (ignorando mayúsculas/minúsculas)
const task = actividadesSchedules.find(a => a.title && a.title.toLowerCase() === title.toLowerCase());

if (!task) {
    console.error("No se encontró la actividad con ese título:", title);
    return interaction?.reply({
        content: "❌ No encontré una actividad con ese título.",
        ephemeral: true
    });
}

// Crear embed de actividad completada
const embedLog = new EmbedBuilder()
    .setTitle(`✅ Actividad Completada: ${task.title}`)
    .setDescription(`**Completada por:** ${pending.userIds?.map(u => `<@${u}>`).join(", ") || "Desconocido"}`)
    .setColor("Green");

// Si hay evidencia, añadir imagen
if (pending.evidenciaUrl) {
    embedLog.setImage(pending.evidenciaUrl);
}

// Enviar a canales de logs y completadas
await client.channels.cache.get(logsChannelId)?.send({ embeds: [embedLog] });
await client.channels.cache.get(completedChannelId)?.send({ embeds: [embedLog] });

// Actualizar interacción si aplica
if (interaction) {
    await interaction.update({
        content: `✅ Actividad "${task.title}" registrada y enviada.`,
        components: []
    });
}

                }
                else if (pending.type === "graffiti") {
                    const data = loadIni(grafitisFile);
                    if (!data[pending.userId]) data[pending.userId] = { grafitis: 0 };
                    data[pending.userId].grafitis = parseInt(data[pending.userId].grafitis || 0) + 1;
                    saveIni(grafitisFile, data);

                    const embedLog = new EmbedBuilder()
                        .setTitle("🎨 Graffiti Confirmado")
                        .setDescription(`Usuario: <@${pending.userId}>\nUbicación: ${pending.location}`)
                        .setColor("Green")
                        .setThumbnail("https://cdn.discordapp.com/attachments/1424158266581188729/1424165836666441839/imagenes_zona_47.png?ex=68e2f54b&is=68e1a3cb&hm=0a776672147d27672c13ac5200b05246b09e9a9bad199af1c18a91aa70aa8dfa&");
                    if (pending.evidenciaUrl) embedLog.setImage(pending.evidenciaUrl);
                    await client.channels.cache.get(logsChannelId)?.send({ embeds: [embedLog] });

                    await interaction.update({ content: "✅ Graffiti registrado y enviado a logs.", components: [] });
                }

                else if (pending.type === "defensa") {
                    // pending.result and pending.location (if provided)
                    const embedLog = new EmbedBuilder()
                        .setTitle("🛡️ Defensa Registrada")
                        .setDescription(`Resultado: **${(pending.result || "N/A").toUpperCase()}**\nUsuario: <@${pending.userId}>\nUbicación: ${pending.location || "N/A"}`)
                        .setColor(pending.result === "ganado" ? "Green" : "Red")
                        .setThumbnail("https://cdn.discordapp.com/attachments/1424158266581188729/1424165836666441839/imagenes_zona_47.png?ex=68e2f54b&is=68e1a3cb&hm=0a776672147d27672c13ac5200b05246b09e9a9bad199af1c18a91aa70aa8dfa&");
                        if (pending.evidenciaUrl) embedLog.setImage(pending.evidenciaUrl);
                    await client.channels.cache.get(logsChannelId)?.send({ embeds: [embedLog] });

                    // si fue ganado -> programar aviso a 12h
                    if (pending.result === "ganado") {
                        const img = pending.evidenciaUrl || null;
                        setTimeout(async () => {
                            try {
                                const defChan = client.channels.cache.get(defensaChannelId);
                                if (defChan) {
                                    const defEmbed = new EmbedBuilder()
                                        .setTitle("⚠️ Defensa Programada")
                                        .setDescription(`📢 Estén atentos al TAB — tenemos defensa dentro de 30 minutos en **${pending.location || "ubicación registrada"}**`)
                                        .setColor("Orange")
                                        .setThumbnail("https://cdn.discordapp.com/attachments/1424158266581188729/1424165836666441839/imagenes_zona_47.png?ex=68e2f54b&is=68e1a3cb&hm=0a776672147d27672c13ac5200b05246b09e9a9bad199af1c18a91aa70aa8dfa&");
                                    if (img) defEmbed.setImage(img);
                                    await defChan.send({ embeds: [defEmbed] });
                                }
                            } catch (err) {
                                console.error("Error al enviar aviso de defensa:", err);
                            }
                        }, (11 * 60 * 60 * 1000) + (30 * 60 * 1000)); // 11 horas 30 minutos
                    }

                    await interaction.update({ content: "✅ Defensa registrada y enviada a logs.", components: [] });
                }

                delete client.pendingByEvidence[evId];
                return;
            }

            // other buttons: ignore
        }

         // selectUsers_<originalBtnId>
            if (interaction.isUserSelectMenu()) {
        const cid = interaction.customId;
        if (cid.startsWith("selectUsers_")) {
            const userIds = interaction.values;
            const originalButtonId = cid.replace("selectUsers_", "");

            try {
                // Buscar mensaje original en canales configurados
                let originalMessage = null;
                let foundChannel = null;

                for (const chId of actividadesChannelId) {
                    const ch = client.channels.cache.get(chId);
                    if (!ch) continue;

                    try {
                        const messages = await ch.messages.fetch({ limit: 100 });
                        const msg = messages.find(
                            m => m.components?.[0]?.components?.[0]?.customId === originalButtonId
                        );
                        if (msg) {
                            originalMessage = msg;
                            foundChannel = ch;
                            break;
                        }
                    } catch (err) {
                        console.warn(`No se pudieron obtener mensajes del canal ${chId}:`, err.message);
                    }
                }

                if (!originalMessage) {
                    return interaction.reply({
                        content: "❌ No se encontró el mensaje de la actividad en ningún canal configurado.",
                        ephemeral: true
                    });
                }

                // Guardar info pendiente
                client.pendingByUser[interaction.user.id] = {
                    type: "actividad",
                    userIds,
                    activityMessageId: originalMessage.id,
                    activityChannelId: foundChannel.id,
                    originalButtonId
                };

                await interaction.update({
                    content: `✅ Por favor, sube la evidencia en <#${evidenciasChannelId}> y luego confirma.`,
                    components: []
                });
            } catch (err) {
                console.error("Error selectUsers:", err);
                await interaction.reply({
                    content: "❌ Error interno al procesar selección.",
                    ephemeral: true
                });
            }
        }
    }
        // ---- Select menus ----
        if (interaction.isStringSelectMenu()) {
             
            const cid = interaction.customId;

            if (cid === "ticket_select") {
        const tipoTicket = interaction.values[0]; // Valor seleccionado
        const guild = interaction.guild;
        const user = interaction.user;

        // ID de la categoría donde quieres que se creen los tickets
        const categoriaTickets = "1428532698837946439";

        guild.channels.create({
            name: `ticket-${user.username.toLowerCase()}`,
            type: 0, // GUILD_TEXT
            parent: categoriaTickets, // <-- Aquí asignas la categoría
            permissionOverwrites: [
                {
                    id: guild.roles.everyone.id,
                    deny: ["ViewChannel"],
                },
                {
                    id: user.id,
                    allow: ["ViewChannel", "SendMessages", "AttachFiles", "ReadMessageHistory"],
                },
                {
                    id: "1414633250952974528", // rol de staff
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
                }
            ]
        }).then(async (ticketChannel) => {
            await ticketChannel.send({
                content: `Hola <@${user.id}>, has abierto un ticket de tipo **${tipoTicket}**. Nuestro staff te atenderá pronto.`
            });

            await interaction.reply({
                content: `✅ Tu ticket ha sido creado: ${ticketChannel}`,
                ephemeral: true
            });
        }).catch(err => {
            console.error("Error creando ticket:", err);
            interaction.reply({ content: "❌ No se pudo crear el ticket.", ephemeral: true });
        });
            }


            // graffiti_location
            if (cid === "graffiti_location") {
                const location = interaction.values[0];
                client.pendingByUser[interaction.user.id] = {
                    type: "graffiti",
                    userId: interaction.user.id,
                    location
                };
                await interaction.update({ content: `✅ Sube la evidencia del graffiti en <#${evidenciasChannelId}> y luego confirma.`, components: [] });
                return;
            }

            // defensa_result -> ahora pedimos ubicacion
            if (cid === "defensa_result") {
                const result = interaction.values[0]; // 'ganado' or 'perdido'
                // guardar resultado temporal
                client.pendingByUser[interaction.user.id] = { type: "defensa", result, userId: interaction.user.id };
                // ahora mostramos select de ubicaciones (igual que graffiti locations)
                const locMenu = new StringSelectMenuBuilder()
                    .setCustomId("defensa_location")
                    .setPlaceholder("Selecciona ubicación")
                    .addOptions([
                        { label: "Banning", value: "banning" },
                        { label: "Mesa", value: "mesa" },
                        { label: "Aeropuerto", value: "aeropuerto" },
                        { label: "Davis", value: "davis" },
                        { label: "Rancho", value: "rancho" },
                        { label: "Murrieta", value: "murrieta" },
                        { label: "Burro", value: "burro" },
                        { label: "Tataviam", value: "tataviam" },
                        { label: "Puerta", value: "puerta" },
                        { label: "MazeBank", value: "mazebank" },
                        { label: "Chamberlains", value: "chamberlains" },
                        { label: "Strawberry", value: "strawberry" },
                        { label: "Cypress", value: "cypress" },
                        { label: "Elyssian", value: "elyssian" }
                    ]);
                const row = new ActionRowBuilder().addComponents(locMenu);
                await interaction.update({ content: "Selecciona la ubicación de la defensa:", components: [row] });
                return;
            }

            // defensa_location -> finalizamos (si ganado pedimos imagen, si perdido registramos)
            if (cid === "defensa_location") {
                const location = interaction.values[0];
                const pending = client.pendingByUser[interaction.user.id];
                if (!pending || pending.type !== "defensa") {
                    await interaction.update({ content: "❌ No se encontró un registro de defensa previo.", components: [] });
                    return;
                }
                // añadir location
                pending.location = location;
                client.pendingByUser[interaction.user.id] = pending;

                if (pending.result === "ganado") {
                    await interaction.update({ content: `✅ Has seleccionado GANADO en **${location}**. Sube la evidencia en <#${evidenciasChannelId}> y confirma.`, components: [] });
                } else {
                    // perdido: registramos inmediatamente en logs (sin imagen)
                    const embedLog = new EmbedBuilder()
                        .setTitle("🛡️ Defensa Registrada - PERDIDA")
                        .setDescription(`Usuario: <@${interaction.user.id}>\nUbicación: ${location}\nResultado: PERDIDO`)
                        .setColor("Red")
                        .setThumbnail("https://cdn.discordapp.com/attachments/1424158266581188729/1424165836666441839/imagenes_zona_47.png?ex=68e2f54b&is=68e1a3cb&hm=0a776672147d27672c13ac5200b05246b09e9a9bad199af1c18a91aa70aa8dfa&");
                    await client.channels.cache.get(logsChannelId)?.send({ embeds: [embedLog] });
                    await interaction.update({ content: `✅ Defensa marcada como PERDIDA en ${location} y registrada en logs.`, components: [] });
                    delete client.pendingByUser[interaction.user.id];
                }
                return;
            }
        }
    } catch (err) {
        console.error("Error en InteractionCreate:", err);
        try { if (interaction.replied || interaction.deferred) { /* nothing */ } } catch {}
    }
});
// ===== Mensajes en canal de evidencias =====
client.on(Events.MessageCreate, async (message) => {
    try {
        if (message.author.bot) return;
        if (message.channel.id !== evidenciasChannelId) return;

        // buscar pending por user
        const pendingUser = client.pendingByUser[message.author.id];
        if (!pendingUser) return;

        // guardar pending por evidencia (message.id) y añadir url
        const pending = {
            ...pendingUser,
            evidenciaUrl: message.attachments.first()?.url || null,
            uploadedBy: message.author.id
        };
        client.pendingByEvidence[message.id] = pending;
        delete client.pendingByUser[message.author.id];

        // responder al mensaje con botones Confirmar/Cancelar
        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder().setCustomId(`confirm_${message.id}`).setLabel("Confirmar").setStyle(ButtonStyle.Success),
            new ButtonBuilder().setCustomId(`cancel_${message.id}`).setLabel("Cancelar").setStyle(ButtonStyle.Danger)
        );
        await message.reply({ content: "Confirma la evidencia si es válida:", components: [row] });
    } catch (err) {
        console.error("Error en MessageCreate evidencias:", err);
    }
});

client.on("guildMemberAdd", async (member) => {
  const channel = member.guild.channels.cache.get("1414632918458044476");
  if (!channel) return;

  const canvas = Canvas.createCanvas(800, 250);
  const ctx = canvas.getContext("2d");

  // Fondo (puedes cambiar la imagen)
  const background = await Canvas.loadImage("./bienvenida.png");
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
// Centrar horizontalmente
//ctx.textAlign = "center";
  // Texto
 // ctx.font = "36px Sans";
 // ctx.fillStyle = "#ffffff";
 // ctx.fillText("Bienvenid@ a Zone 47", canvas.width / 2, 100);
 // ctx.fillText("Esperamos que llegues para quedarte!", canvas.width / 2, 150);

  // Avatar del usuario
 /* const avatar = await Canvas.loadImage(member.user.displayAvatarURL({ extension: "png" }));
  ctx.beginPath();
  ctx.arc(125, 125, 100, 0, Math.PI * 2, true);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(avatar, 25, 25, 200, 200);*/

  const attachment = new AttachmentBuilder(canvas.toBuffer(), { name: "bienvenida.png" });
  await channel.send({ content: `👋 ¡Bienvenido a Velmora Corp! ${member.user} Nos alegra tenerte aquí.`, files: [attachment] });

});

// ===== Registrar comandos slash al iniciar (guild only para test) =====
client.on(Events.ClientReady, async () => {
    try {
        console.log(`✅ Bot listo: ${client.user.tag}`);
       const commands = [
            new SlashCommandBuilder().setName("veractividad").setDescription("Ver actividades usuario")
                .addUserOption(opt => opt.setName("usuario").setDescription("Usuario").setRequired(true))
                .addStringOption(opt => opt.setName("inicio").setDescription("Fecha inicio (opcional)").setRequired(false))
                .addStringOption(opt => opt.setName("fin").setDescription("Fecha fin (opcional)").setRequired(false)),
            new SlashCommandBuilder().setName("forzaractividad").setDescription("Forzar el envío inmediato de una actividad programada")
                .addStringOption(opt => opt.setName("titulo").setDescription("Título de la actividad").setRequired(true)),
           // new SlashCommandBuilder().setName("botongraffiti").setDescription("Coloca un botón para registrar graffiti"),
            //new SlashCommandBuilder().setName("defensaboton").setDescription("Coloca un botón para registrar defensa"),
            new SlashCommandBuilder().setName("resetall").setDescription("Resetea todas las actividades"),
            new SlashCommandBuilder().setName("resetuser").setDescription("Resetea actividades de un usuario")
                .addUserOption(opt => opt.setName("usuario").setDescription("Usuario").setRequired(true)),
            new SlashCommandBuilder()
    .setName("advertir")
    .setDescription("Advierte a un usuario y registra la advertencia.")
    .addUserOption(opt =>
        opt.setName("usuario")
            .setDescription("Usuario a advertir")
            .setRequired(true))
    .addStringOption(opt =>
        opt.setName("razon")
            .setDescription("Razón de la advertencia")
            .setRequired(true))
    .addAttachmentOption(opt =>
        opt.setName("imagen")
            .setDescription("Evidencia o imagen opcional")),

            new SlashCommandBuilder()
    .setName("quitaradvertencia")
    .setDescription("Resta 1 advertencia a un usuario.")
    .addUserOption(opt =>
        opt.setName("usuario")
           .setDescription("Usuario al que se le restará la advertencia")
           .setRequired(true)
    ),

            new SlashCommandBuilder()
    .setName("resetadvertencias")
    .setDescription("Resetea las advertencias de un usuario.")
    .addUserOption(opt =>
        opt.setName("usuario")
           .setDescription("Usuario a limpiar")
           .setRequired(true)
    ),

    new SlashCommandBuilder()
    .setName("verificacion")
    .setDescription("Envía el mensaje de verificación"),
  
  new SlashCommandBuilder()
    .setName("tickets")
    .setDescription("Crea el menú de tickets"),

    new SlashCommandBuilder()
    .setName("cerrarticket")
    .setDescription("Cierra un ticket y guarda el transcript")
    .addStringOption(option =>
        option
            .setName("motivo")
            .setDescription("Motivo del cierre del ticket")
            .setRequired(false) // opcional
    ),


new SlashCommandBuilder()
    .setName("resetadvertenciasall")
    .setDescription("Resetea todas las advertencias de todos los usuarios."),
        
        new SlashCommandBuilder()
    .setName("ranking")
    .setDescription("Muestra el Top 5 de miembros con más actividades"),

        new SlashCommandBuilder()
    .setName("rankingcompleto")
    .setDescription("Genera un archivo .txt con el ranking completo de todos los miembros")
            


        ].map(c => c.toJSON());

        const guild = client.guilds.cache.get(guildId);
        if (guild) {
            await guild.commands.set(commands);
            console.log("✅ Comandos slash registrados en guild.");
        } else {
            console.warn("Guild no encontrada para registrar comandos. Revisa guildId.");
        }
    } catch (err) {
        console.error("Error registrando comandos:", err);
    }
});

// ===== Login =====
// Usar variable de entorno para el token (más seguro)
const TOKEN = process.env.DISCORD_TOKEN;

if (!TOKEN) {
    console.error("❌ ERROR: No se encontró el token de Discord.");
    console.error("Asegúrate de configurar la variable de entorno DISCORD_TOKEN");
    process.exit(1);
}

client.login(TOKEN);