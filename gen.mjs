import {writeFileSync,mkdirSync} from 'fs'
const css=`:root{color-scheme:light dark}body{font:17px/1.6 system-ui,sans-serif;max-width:680px;margin:0 auto;padding:32px 20px 64px}h1{font-size:28px;line-height:1.2}h2{font-size:19px;margin-top:32px}a{color:#0a66c2}@media(prefers-color-scheme:dark){body{background:#15171c;color:#e8e8ea}a{color:#7ab8ff}}hr{margin:48px 0;border:0;border-top:1px solid #8886}`
const page=(l,t,b)=>`<!doctype html>\n<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><style>${css}</style></head><body>\n${b}\n</body></html>\n`
const M='overallabs@gmail.com', mail=`<a href="mailto:${M}">${M}</a>`
const app=(n,id,es,en)=>page('es',`Política de privacidad de ${n}`,`<h1>Política de privacidad de ${n}</h1>
<p>App para Android <code>${id}</code>. Desarrollador en Google Play: NEXium (Last Chance Studio). Vigente desde el 25 de diciembre de 2026. <a href="#en" lang="en">English version</a></p>
<h2>En resumen</h2><p>${n} no recopila ni comparte datos personales. No pide cuenta, no tiene anuncios ni herramientas de análisis, ${(n==='TOWERLOCK'||n==='SOS Piel')?'y es para un solo jugador':'y se juega contra rivales controlados por el propio juego'}.</p>
<h2>Qué se guarda en tu celular</h2><p>${es} Esos datos se quedan en tu dispositivo y no llegan a nosotros. Si usas la copia de seguridad de Android, Google puede guardar una copia en tu propia cuenta de Google.</p>
<h2>Permisos</h2><p>La app usa la vibración del celular${n==='Juguerra'?' y declara el permiso de internet, aunque esta versión no se conecta a ningún servidor nuestro':''}. No pide ubicación, contactos, cámara, micrófono ni acceso a tus archivos.</p>
<h2>Cómo borrar los datos</h2><p>Borra los datos de la app en los ajustes de Android o desinstálala. Nosotros no tenemos nada que borrar, porque no recibimos tus datos.</p>
<h2>Seguridad</h2><p>Android guarda los datos del juego en el espacio privado de la app.</p>
<h2>Menores de edad</h2><p>El juego está dirigido a personas de 13 años o más.</p>
<h2>Google Play</h2><p>La descarga y las actualizaciones las gestiona Google Play, según la <a href="https://policies.google.com/privacy?hl=es">política de privacidad de Google</a>.</p>
<h2>Cambios</h2><p>Si una versión futura necesita datos, por ejemplo para jugar en línea, actualizaremos esta página antes de activarla.</p>
<h2>Contacto</h2><p>Escríbenos a ${mail}.</p>
<hr><section id="en" lang="en"><h1>${n} Privacy Policy</h1><p>Android app <code>${id}</code>. Google Play developer: NEXium (Last Chance Studio). Effective December 25, 2026.</p>
<p><b>${n} does not collect or share personal data.</b> It needs no account and has no ads or analytics. ${(n==='TOWERLOCK'||n==='SOS Piel')?'It is a single-player game':'Matches are played against computer-controlled rivals'}.</p>
<p><b>On your device:</b> ${en} This stays on your device and never reaches us. If you use Android backup, Google may keep a copy in your own Google account.</p>
<p><b>Permissions:</b> vibration${n==='Juguerra'?', and the internet permission, although this version does not connect to any server of ours':''}. No location, contacts, camera, microphone or file access.</p>
<p><b>Deleting data:</b> clear the app's data in Android settings or uninstall it. We hold none of your data.</p>
<p><b>Security:</b> Android keeps game data in the app's private storage.</p>
<p><b>Age:</b> the game is intended for people aged 13 and over.</p>
<p><b>Google Play</b> handles downloads and updates under <a href="https://policies.google.com/privacy">Google's Privacy Policy</a>.</p>
<p><b>Changes:</b> if a future version needs data, for example for online play, we will update this page before enabling it.</p>
<p><b>Contact:</b> ${mail}</p></section>`)
for(const [d,h] of [['sospiel',app('SOS Piel','com.nex.sospiel','El juego guarda tus estrellas y el ajuste de sonido.','the game saves your stars and the sound setting.').replace('25 de diciembre','31 de diciembre').replace('December 25','December 31')],['patabum',app('PAWZOOKA','com.nex.patabum','El juego guarda tu apodo, progreso, monedas, mascotas, minimascotas, armas y ajustes.','the game saves your nickname, progress, coins, pets, minipets, weapons and settings.')],['towerlock',app('TOWERLOCK','com.nex.towerlock','El juego guarda tu progreso, estrellas, monedas, mejoras y ajustes.','the game saves your progress, stars, coins, upgrades and settings.')],['juguerra',app('Juguerra','com.nex.juguerra','El juego guarda tu apodo, progreso, puntos, piezas del vestidor y ajustes.','the game saves your nickname, progress, points, outfits and settings.')],['cascazo',app('CASCAZO','com.nex.cascazo','El juego guarda tu progreso, monedas, mejoras, armas, penachos y ajustes.','the game saves your progress, coins, upgrades, weapons, helmet crests and settings.')]]){mkdirSync(d,{recursive:true});writeFileSync(d+'/index.html',h)}
writeFileSync('index.html',page('es','Last Chance Studio',`<h1>Last Chance Studio</h1><p>Políticas de privacidad de nuestros juegos:</p><ul><li><a href="patabum/">PAWZOOKA</a></li><li><a href="juguerra/">Juguerra</a></li><li><a href="cascazo/">CASCAZO</a></li><li><a href="towerlock/">TOWERLOCK</a></li><li><a href="sospiel/">SOS Piel</a></li></ul><p>Contacto: ${mail}</p>`))
