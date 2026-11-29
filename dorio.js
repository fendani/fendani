const articlesRepository = [
    {
        id: "august-krogh",
        title: "August Krogh",
        publishedDate: "2026-09-08",
        keywords: ["krogh", "august", "homme", "nobel", "danois", "scientifique", "physiologiste"],
        infobox: {
            image: "krogh.jpg",
            title: "August Krogh 🏆 <br><small>Les 100 personnalités gitanes du XXe siècle</small>",
            details: [
                { label: "Naissance", value: "15 novembre 1874<br>Grenå (Danemark)" },
                { label: "Décès", value: "13 septembre 1949 <br>(à 64 ans)<br>Copenhague (Danemark)" },
                { label: "Nationalité", value: "Danoise" },
                { label: "Parents", value: "Viggo Krogh<br>Marie Drechmann" },
                { label: "Enfant", value: "Bodil Schmidt-Nielsen" },
                { label: "Profession", value: "Physiologiste<br>Enseignant-chercheur<br>Médecin" },
                { label: "Origine gitane", value: "Maternelle<sup id='source-ref1'><a href='#notes-et-references' onclick=\"document.getElementById('ref-1').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>1</strong></small></a></sup>" },
                { label: "Principales récompenses", value: "<small><strong>1920</strong></small><br>Prix Nobel de physiologie ou médecine<sup id='source-ref2'><a href='#notes-et-references' onclick=\"document.getElementById('ref-2').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>2</strong></small></a></sup>" }
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>Prix Nobel de Médecine en 1920, August Krogh a réalisé de nombreux travaux scientifiques, notamment sur la régulation capillaire.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Biographie</h4>
            <p>Schack August Steenberg Krogh est un physiologiste danois de renom, lauréat du prix Nobel de physiologie ou médecine en 1920 pour ses découvertes majeures sur les mécanismes de régulation capillaire et l'irrigation sanguine des muscles.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Formation</h4>
            <p>Il effectue l'essentiel de son parcours académique et de ses recherches au sein de prestigieuses institutions danoises, se passionnant très tôt pour la physiologie animale et humaine.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Recherches et physiologie</h4>
            <p>Formé à l'Université de Copenhague, August Krogh a consacré sa vie à l'étude de la respiration et de la circulation sanguine, concevant lui-même des instruments de mesure novateurs et d'une grande précision.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },

    {
        id: "pavel-koloverdov",
        title: "Pavel Koloverdov",
        publishedDate: "2026-11-26",
        keywords: ["pavel", "koloverdov", "Павел", "Коловердов", "russe", "judo", "judoka", "or", "médaille", "gitan", "sport"],
        infobox: {
            image: "kolov1.jpg",
imageCredit: " Crédits photo : <br> Министерство физической культуры и спорта Московской области / Федерация дзюдо России / Tous droits réservés",
            title: "Pavel Koloverdov 🏆<br><small>Les 100 personnalités gitanes du XXIe siècle</small>",
            details: [
                { label: "Naissance", value: "2006 ou 2007<br>Mytichtchi<sup id='source-ref1'><a href='#notes-et-references' onclick=\"document.getElementById('ref-1').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>1</strong></small></a></sup> (Russie)" },
                { label: "Nationalité", value: "Russe" },
                { label: "Profession", value: "Judoka" },
                { label: "Principales récompenses", value: "<small><strong>2026</strong></small><br>Champion du monde junior (rang : 1)<sup id='source-ref2'><a href='#notes-et-references' onclick=\"document.getElementById('ref-2').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>2</strong></small></a></sup><br><small><strong>2026</strong></small><br>Coupe d'Europe junior (rang : 1) <sup id='source-ref3'><a href='#notes-et-references' onclick=\"document.getElementById('ref-3').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>3</strong></small></a></sup>" }
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>Champion du monde junior en 2026, Pavel Koloverdov (<em>Павел Коловердов</em>) est récompensé par 10 médailles (dont 4 médailles or) à seulement 20 ans. </p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Premiers succès</h4>
            <p>Koloverdov est sacré champion de judo en Russie en 2021 : la presse (notamment locale) relate l'événement.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Confirmation</h4>
            <p>En 2026, Koloverdov remporte le premier prix de la Coupe d'Europe de Judo (junior) en Hongrie. Quelques mois plus tard, en Ouzbékistan, il remporte le titre de Champion du Monde junior de judo, après avoir vaincu le triple champion d'Afrique, l'Algérien Oussama Abdelhak Hezil.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Célébration de la culture gitane</h4>
            <p>Plusieurs médias (dont GipsyNews) expliquent que la danse effectuée par Koloverdov est une référence directe à sa culture gitane, puisqu'il s'agit de la tsiganochka (Цыганочка). Par ailleurs, sur sa ceinture noire, le mot "Gypsy" (gitan) a été brodé. Des Gitans du monde entier l'ont félicité pour sa consécration.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    <a href="https://mytyshi.ru/article/mytischinskij-dzyudoist-chempion-rossii-296804"
                       target="_blank"
                       style="color: var(--secondary-color); text-decoration: none;"
                        rel="noopener noreferrer">
                    Le judoka de Mytichtchi devient champion de Russie </a>[article en langue russe].
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
   <li id="ref-3">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref3" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>

            </ol>
        `
    },

  {
        id: "lola-cabrillana",
        title: "Lola Cabrillana",
        publishedDate: "2026-11-29",
        keywords: ["lola", "cabrillana", "écrivain", "littérature", "roman", "femme", "romancière", "gitane", "espagnole", "espagne"],
        infobox: {
            image: "lolacabrillana.jpg",
imageCredit: "Crédits photo : <br> Lola Cabrillana / Diario Sur / Tous droits réservés",
            title: "Lola Cabrillana 🏆<br><small>Les 100 personnalités gitanes du XXIe siècle</small>", 
            details: [
                { label: "Nom complet", value: "María Dolores Flores Padilla" },
  { label: "Naissance", value: "1972<br>Málaga (Espagne)" },
                { label: "Nationalité", value: "Espagnole"},
                { label: "Profession", value: "Romancière<br>Enseignante"},
{ label: "Oeuvres notables", value: "La Maestra Gitana<br>Las Cuatro Esquinas del Mar<br>Vulnerables"},
                { label: "Distinctions", value: "<small><strong>2025</strong></small><br>Artículo 14 - Mujeres Excelentes de Andalucía<small><strong><br>2026</strong></small><br>Finaliste - XXXII Premio Andalucía de la Crítica pour <em>Vulnerables</em>" }
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>Romancière prolifique et enseignante engagée, Lola Cabrillana (née María Dolores Flores Padilla) est non seulement traduite, mais aussi lue et promue partout dans le monde (France, Chine, etc.). </p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Premiers succès</h4>
            <p>Koloverdov est sacré champion de judo en Russie en 2021 : la presse (notamment locale) relate l'événement.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Confirmation</h4>
            <p>En 2026, Koloverdov remporte le premier prix de la Coupe d'Europe de Judo (junior) en Hongrie. Quelques mois plus tard, en Ouzbékistan, il remporte le titre de Champion du Monde junior de judo, après avoir vaincu le triple champion d'Afrique, l'Algérien Oussama Abdelhak Hezil.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Célébration de la culture gitane</h4>
            <p>Plusieurs médias (dont GipsyNews) expliquent que la danse effectuée par Koloverdov est une référence directe à sa culture gitane, puisqu'il s'agit de la tsiganochka (Цыганочка). Par ailleurs, sur sa ceinture noire, le mot "Gypsy" (gitan) a été brodé. Des Gitans du monde entier l'ont félicité pour sa consécration.</p>

<h4 id="sec-publications" style="margin: 1.8rem 0 0.4rem 0; color: var(--primary-color); font-weight: 600; letter-spacing: -0.01em;">Publications</h4>

<div class="disco-wrapper">
    <div class="disco-controls">
        <button type="button" class="disco-arrow" id="livre-prev" aria-label="Ouvrage précédent" onclick="scrollStrip('livre-strip', 'livre-prev', 'livre-next', -1)">←</button>
        <button type="button" class="disco-arrow" id="livre-next" aria-label="Ouvrage suivant" onclick="scrollStrip('livre-strip', 'livre-prev', 'livre-next', 1)">→</button>
    </div>

    <div class="disco-strip" id="livre-strip" onscroll="updateStripArrows('livre-strip', 'livre-prev', 'livre-next')">
        
  <article class="disco-piece">
            <div class="disco-frame">
                <img src="voces-color-canela.jpg" alt="Voces Color Canela">
                <span class="disco-year">2020</span>
            </div>
            <h5 class="disco-album-title">Voces Color Canela</h5>
            <span class="disco-sub">Lola Cabrillana · Auto-édité / Amazon KDP</span>
            <span class="disco-sub">Roman · 306 p.</span>
        </article>
  
  <article class="disco-piece">
            <div class="disco-frame">
                <img src="la-maestra-gitana.jpg" alt="La Maestra Gitana">
                <span class="disco-year">2023</span>
            </div>
            <h5 class="disco-album-title">La Maestra Gitana</h5>
            <span class="disco-sub">Lola Cabrillana · Éditions Grijalbo</span>
            <span class="disco-sub">Roman · 432 p.</span>
        </article>

  <article class="disco-piece">
            <div class="disco-frame">
                <img src="las-cuatro-esquinas-del-mar.jpg" alt="Las Cuatro Esquinas del Mar">
                <span class="disco-year">2024</span>
            </div>
            <h5 class="disco-album-title">Las Cuatro Esquinas del mar</h5>
            <span class="disco-sub">Lola Cabrillana · Éditions Grijalbo</span>
            <span class="disco-sub">Roman · 448 p.</span>
        </article>

 <article class="disco-piece">
            <div class="disco-frame">
                <img src="vulnerables.jpg" alt="Vulnerables">
                <span class="disco-year">2025</span>
            </div>
            <h5 class="disco-album-title">Vulnerables</h5>
            <span class="disco-sub">Lola Cabrillana · Éditions Grijalbo</span>
            <span class="disco-sub">Roman · 384 p.</span>
        </article>

<article class="disco-piece">
            <div class="disco-frame">
                <img src="meastra-invisibles.jpg" alt="La Maestra de los Invisibles">
                <span class="disco-year">2026</span>
            </div>
            <h5 class="disco-album-title">La Maestra de los Invisibles</h5>
            <span class="disco-sub">Lola Cabrillana · Éditions Grijalbo</span>
            <span class="disco-sub">Roman · 416 p.</span>
        </article>
    </div>

</div>


            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    <a href="https://mytyshi.ru/article/mytischinskij-dzyudoist-chempion-rossii-296804"
                       target="_blank"
                       style="color: var(--secondary-color); text-decoration: none;"
                        rel="noopener noreferrer">
                    Le judoka de Mytichtchi devient champion de Russie </a>[article en langue russe].
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
   <li id="ref-3">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref3" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>

            </ol>
        `
    },

    {
        id: "castro-alves",
        title: "Castro Alves",
        publishedDate: "2026-09-08",
        keywords: ["castro", "alves", "poète", "brésil", "homme", "condorisme", "littérature"],
        infobox: {
            image: "castro.png",
            title: "Castro Alves 🏆 <br><small>Les 100 personnalités gitanes du XIXe siècle</small>",
            details: [
               
                { label: "Nom complet", value: "Antônio Federico de Castro Alves" },
                { label: "Naissance", value: "13 novembre 1847<br>Cachoeira (Brésil)" },
                { label: "Décès", value: "6 juillet 1871 <br>(à 24 ans)<br>Salvador, Bahia (Brésil)" },
                { label: "Nationalité", value: "Brésilienne" },
                { label: "Parents", value: "Antônio José Alves<br>Clélia Brasília da Silva Castro" },
                { label: "Origine gitane", value: "Maternelle<sup id='source-ref1'><a href='#notes-et-references' onclick=\"document.getElementById('ref-1').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>1</strong></small></a></sup>" },
                { label: "Profession", value: "Poète<br>Dramaturge" },
                { label: "Chefs d'oeuvre", value: "O Navio Negreiro<br>Espumas Flutuantes" },
                { label: "Distinction honorifique", value: "<small><strong>1897 (POSTHUME) | SIÈGE N°7</strong></small><br>Patronage de l'Academia Brasileira de Letras" }
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>"Poète national par excellence", Castro Alves est considéré, en seulement 24 ans d'existence, comme l'un des plus grands écrivains brésiliens.<br>Ses poèmes révolutionnaires et abolitionnistes lui donnent le surnom de "poète des esclaves". Inspiré par Victor Hugo, Lamartine, Byron et d'autres écrivains romantiques, Castro Alves est l'un des principaux écrivains du Condorisme, mouvement brésilien dans lequel les écrivains évoquent les disparités sociales.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Biographie</h4>
            <p>Schack August Steenberg Krogh est un physiologiste danois de renom, lauréat du prix Nobel de physiologie ou médecine en 1920 pour ses découvertes majeures sur les mécanismes de régulation capillaire et l'irrigation sanguine des muscles.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Formation</h4>
            <p>Il effectue l'essentiel de son parcours académique et de ses recherches au sein de prestigieuses institutions danoises, se passionnant très tôt pour la physiologie animale et humaine.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Recherches et physiologie</h4>
            <p>Formé à l'Université de Copenhague, August Krogh a consacré sa vie à l'étude de la respiration et de la circulation sanguine, concevant lui-même des instruments de mesure novateurs et d'une grande précision.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },

  {
        id: "anton-cortes",
        title: "Antón Cortés",
        publishedDate: "2026-11-12",
        keywords: ["anton", "cortes", "piano", "gitan", "pianiste", "homme", "espagne", "musique"],
        infobox: {
            image: "antoncortespiano.jpg",
            title: "Antón Cortés",
            details: [
                { label: "Nom complet", value: "Antón Cortés Marín" },
                { label: "Naissance", value: "17 août 2007<br>Palma de Mayorca (Espagne)" },
                { label: "Nationalité", value: "Espagnole" },
                { label: "Origine", value: "Gitane<sup id='source-ref1'><a href='#notes-et-references' onclick=\"document.getElementById('ref-1').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>1</strong></small></a></sup>" },
                { label: "Profession", value: "Pianiste<br>Compositeur" },
                { label: "Compositions principales", value: "Eres Como Un Laberinto<br>Romance De La Luna" },
                { label: "Distinctions", value: "<small><strong>2019</strong></small><br>Artista Revelación del Festival Internacional de Cine Infest<br><small><strong>2023</strong></small><br>Premio Nuevos Creadores del Instituto de Cultura Gitana" }
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>"Poète national par excellence", Castro Alves est considéré, en seulement 24 ans d'existence, comme l'un des plus grands écrivains brésiliens.<br>Ses poèmes révolutionnaires et abolitionnistes lui donnent le surnom de "poète des esclaves". Inspiré par Victor Hugo, Lamartine, Byron et d'autres écrivains romantiques, Castro Alves est l'un des principaux écrivains du Condorisme, mouvement brésilien dans lequel les écrivains évoquent les disparités sociales.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Biographie</h4>
            <p>Schack August Steenberg Krogh est un physiologiste danois de renom, lauréat du prix Nobel de physiologie ou médecine en 1920 pour ses découvertes majeures sur les mécanismes de régulation capillaire et l'irrigation sanguine des muscles.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Formation</h4>
            <p>Il effectue l'essentiel de son parcours académique et de ses recherches au sein de prestigieuses institutions danoises, se passionnant très tôt pour la physiologie animale et humaine.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Recherches et physiologie</h4>
            <p>Formé à l'Université de Copenhague, August Krogh a consacré sa vie à l'étude de la respiration et de la circulation sanguine, concevant lui-même des instruments de mesure novateurs et d'une grande précision.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },

 {
        id: "del-mar-y-la-muerte",
        title: "Del mar y la muerte",
        publishedDate: "2026-11-27",
        keywords: ["oeuvre", "littéraire", "noelia", "cortés", "mar", "muerte", "espagne", "poésie"],
        infobox: {
            image: "delmarylamuerte.jpg",
            title: "Del mar y la muerte",
            details: [
                { label: "Auteur(e)", value: "Noelia Cortés" },
                { label: "Publication", value: "2021" },
                { label: "Langue d'écriture", value: "Espagnole" },
                { label: "Pages", value: "60 <br>(110 pour l'édition de 2024)" },
                { label: "Genre", value: "Poésie" },
                { label: "Maison d'édition", value: "La Carmensita" }            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>"Poète national par excellence", Castro Alves est considéré, en seulement 24 ans d'existence, comme l'un des plus grands écrivains brésiliens.<br>Ses poèmes révolutionnaires et abolitionnistes lui donnent le surnom de "poète des esclaves". Inspiré par Victor Hugo, Lamartine, Byron et d'autres écrivains romantiques, Castro Alves est l'un des principaux écrivains du Condorisme, mouvement brésilien dans lequel les écrivains évoquent les disparités sociales.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Biographie</h4>
            <p>Schack August Steenberg Krogh est un physiologiste danois de renom, lauréat du prix Nobel de physiologie ou médecine en 1920 pour ses découvertes majeures sur les mécanismes de régulation capillaire et l'irrigation sanguine des muscles.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Formation</h4>
            <p>Il effectue l'essentiel de son parcours académique et de ses recherches au sein de prestigieuses institutions danoises, se passionnant très tôt pour la physiologie animale et humaine.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Recherches et physiologie</h4>
            <p>Formé à l'Université de Copenhague, August Krogh a consacré sa vie à l'étude de la respiration et de la circulation sanguine, concevant lui-même des instruments de mesure novateurs et d'une grande précision.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },

{
        id: "esperando-verte",
        title: "Esperando Verte",
        publishedDate: "2026-11-27",
        keywords: ["oeuvre", "musicale", "Niña", "Pastori", "Capricho", "esperando", "verte", "espagne", "musique"],
        infobox: {
            image: "esperandoverte.jpg",
            title: "Esperando Verte",
            details: [
                { label: "Artiste", value: "<a href=\"#nina-pastori\" class=\"article-link\">Niña Pastori</a>" },
                { label: "Publication", value: "27 janvier 2009" },
  { label: "Pistes", value: "11" },
                { label: "Durée", value: "52:04" },
                { label: "Producteur", value: "Chaboli" },
                { label: "Genre", value: "Flamenco" },
 { label: "Label", value: "Ariola" },
                { label: "Distribution", value: "Sony Music Entertainment España, S.L." },
 {
    label: "Distinction honorifique",
    value: `
        <div style="display: inline-flex; align-items: center; gap: 0.55rem; padding: 0.45rem 0.6rem; background: linear-gradient(135deg, #fffdf7 0%, #f9f3e3 100%); border: 1px solid #e6d5a8; border-left: 3px solid #c59b27; border-radius: 6px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);">
            <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true" style="flex-shrink: 0;">
                <defs>
                    <linearGradient id="gramGoldHorn" x1="14" y1="4" x2="31" y2="18" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#f5d77f"/>
                        <stop offset="55%" stop-color="#d4af37"/>
                        <stop offset="100%" stop-color="#9e7616"/>
                    </linearGradient>
                    <linearGradient id="gramGoldBase" x1="6" y1="25" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#8b5a2b"/>
                        <stop offset="100%" stop-color="#5c3a1a"/>
                    </linearGradient>
                    <radialGradient id="gramDisc" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#d4af37"/>
                        <stop offset="28%" stop-color="#2c3e50"/>
                        <stop offset="85%" stop-color="#1a252f"/>
                        <stop offset="100%" stop-color="#34495e"/>
                    </radialGradient>
                </defs>

                <!-- Pavillon du gramophone -->
                <path d="M16.5 14.5C15.5 9.5 19.5 4.2 26.5 3.5C28.8 3.3 30.8 4.4 31.6 6.4C32.5 8.5 31.8 11.2 29.8 13.4C27.2 16.2 22.5 17.5 18.5 16.5" fill="url(#gramGoldHorn)" stroke="#8c6712" stroke-width="1" stroke-linejoin="round"/>
                <ellipse cx="29.3" cy="8.6" rx="2.1" ry="4.6" transform="rotate(-24 29.3 8.6)" fill="#fce9a6" opacity="0.75"/>

                <!-- Bras de lecture -->
                <path d="M16.5 15.5L21.5 19.2L19.8 21.8" stroke="#b8860b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="19.6" cy="22.1" r="1.5" fill="#d4af37" stroke="#8c6712" stroke-width="0.8"/>

                <!-- Plateau / disque -->
                <ellipse cx="15.5" cy="23.5" rx="8.5" ry="3.2" fill="url(#gramDisc)" stroke="#2c3e50" stroke-width="0.8"/>
                <ellipse cx="15.5" cy="23.5" rx="2.2" ry="0.9" fill="#d4af37"/>

                <!-- Socle en bois -->
                <path d="M6.5 25.5H25.5L27 28.2V30.5C27 31.1 26.5 31.5 26 31.5H7C6.4 31.5 6 31.1 6 30.5V28.2L6.5 25.5Z" fill="url(#gramGoldBase)" stroke="#4a2e13" stroke-width="0.9" stroke-linejoin="round"/>
                <rect x="7.5" y="27.6" width="18" height="1.2" rx="0.6" fill="#d4af37" opacity="0.65"/>
            </svg>

            <div style="line-height: 1.25;">
                <span style="display: inline-block; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.04em; color: #8c6712; background: rgba(212, 175, 55, 0.18); padding: 0.1rem 0.38rem; border-radius: 3px; margin-bottom: 0.2rem;">
                    2009 · LATIN GRAMMYs
                </span>
                <div style="font-size: 0.84rem; color: #2c3e50; font-weight: 500;">
                    Meilleur album de flamenco
                </div>
            </div>
        </div>
    `
}
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>"Poète national par excellence", Castro Alves est considéré, en seulement 24 ans d'existence, comme l'un des plus grands écrivains brésiliens.<br>Ses poèmes révolutionnaires et abolitionnistes lui donnent le surnom de "poète des esclaves". Inspiré par Victor Hugo, Lamartine, Byron et d'autres écrivains romantiques, Castro Alves est l'un des principaux écrivains du Condorisme, mouvement brésilien dans lequel les écrivains évoquent les disparités sociales.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Biographie</h4>
            <p>Schack August Steenberg Krogh est un physiologiste danois de renom, lauréat du prix Nobel de physiologie ou médecine en 1920 pour ses découvertes majeures sur les mécanismes de régulation capillaire et l'irrigation sanguine des muscles.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Formation</h4>
            <p>Il effectue l'essentiel de son parcours académique et de ses recherches au sein de prestigieuses institutions danoises, se passionnant très tôt pour la physiologie animale et humaine.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Recherches et physiologie</h4>
            <p>Formé à l'Université de Copenhague, August Krogh a consacré sa vie à l'étude de la respiration et de la circulation sanguine, concevant lui-même des instruments de mesure novateurs et d'une grande précision.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },

{
        id: "la-orilla-de-mi-pelo",
        title: "La Orilla De Mi Pelo",
        publishedDate: "2026-11-27",
        keywords: ["oeuvre", "musicale", "Niña", "Pastori", "Orilla", "Pelo", "orilla", "espagne", "musique"],
        infobox: {
            image: "laorillademipelo.jpg",
            title: "La Orilla De Mi Pelo",
            details: [
                { label: "Artiste", value: "<a href=\"#nina-pastori\" class=\"article-link\">Niña Pastori</a>" },
                { label: "Publication", value: "24 mai 2011" },
  { label: "Pistes", value: "11" },
                { label: "Durée", value: "45:25" },
                { label: "Producteur", value: "Chaboli" },
                { label: "Genre", value: "Flamenco" },
 { label: "Label", value: "Ariola" },
                { label: "Distribution", value: "Sony Music Entertainment España, S.L." },
 {
    label: "Distinction honorifique",
    value: `
        <div style="display: inline-flex; align-items: center; gap: 0.55rem; padding: 0.45rem 0.6rem; background: linear-gradient(135deg, #fffdf7 0%, #f9f3e3 100%); border: 1px solid #e6d5a8; border-left: 3px solid #c59b27; border-radius: 6px; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);">
            <svg width="28" height="28" viewBox="0 0 36 36" fill="none" aria-hidden="true" style="flex-shrink: 0;">
                <defs>
                    <linearGradient id="gramGoldHorn" x1="14" y1="4" x2="31" y2="18" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#f5d77f"/>
                        <stop offset="55%" stop-color="#d4af37"/>
                        <stop offset="100%" stop-color="#9e7616"/>
                    </linearGradient>
                    <linearGradient id="gramGoldBase" x1="6" y1="25" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stop-color="#8b5a2b"/>
                        <stop offset="100%" stop-color="#5c3a1a"/>
                    </linearGradient>
                    <radialGradient id="gramDisc" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stop-color="#d4af37"/>
                        <stop offset="28%" stop-color="#2c3e50"/>
                        <stop offset="85%" stop-color="#1a252f"/>
                        <stop offset="100%" stop-color="#34495e"/>
                    </radialGradient>
                </defs>

                <!-- Pavillon du gramophone -->
                <path d="M16.5 14.5C15.5 9.5 19.5 4.2 26.5 3.5C28.8 3.3 30.8 4.4 31.6 6.4C32.5 8.5 31.8 11.2 29.8 13.4C27.2 16.2 22.5 17.5 18.5 16.5" fill="url(#gramGoldHorn)" stroke="#8c6712" stroke-width="1" stroke-linejoin="round"/>
                <ellipse cx="29.3" cy="8.6" rx="2.1" ry="4.6" transform="rotate(-24 29.3 8.6)" fill="#fce9a6" opacity="0.75"/>

                <!-- Bras de lecture -->
                <path d="M16.5 15.5L21.5 19.2L19.8 21.8" stroke="#b8860b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="19.6" cy="22.1" r="1.5" fill="#d4af37" stroke="#8c6712" stroke-width="0.8"/>

                <!-- Plateau / disque -->
                <ellipse cx="15.5" cy="23.5" rx="8.5" ry="3.2" fill="url(#gramDisc)" stroke="#2c3e50" stroke-width="0.8"/>
                <ellipse cx="15.5" cy="23.5" rx="2.2" ry="0.9" fill="#d4af37"/>

                <!-- Socle en bois -->
                <path d="M6.5 25.5H25.5L27 28.2V30.5C27 31.1 26.5 31.5 26 31.5H7C6.4 31.5 6 31.1 6 30.5V28.2L6.5 25.5Z" fill="url(#gramGoldBase)" stroke="#4a2e13" stroke-width="0.9" stroke-linejoin="round"/>
                <rect x="7.5" y="27.6" width="18" height="1.2" rx="0.6" fill="#d4af37" opacity="0.65"/>
            </svg>

            <div style="line-height: 1.25;">
                <span style="display: inline-block; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.04em; color: #8c6712; background: rgba(212, 175, 55, 0.18); padding: 0.1rem 0.38rem; border-radius: 3px; margin-bottom: 0.2rem;">
                    2011 · LATIN GRAMMYs
                </span>
                <div style="font-size: 0.84rem; color: #2c3e50; font-weight: 500;">
                    Meilleur album de flamenco
                </div>
            </div>
        </div>
    `
}
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>"Poète national par excellence", Castro Alves est considéré, en seulement 24 ans d'existence, comme l'un des plus grands écrivains brésiliens.<br>Ses poèmes révolutionnaires et abolitionnistes lui donnent le surnom de "poète des esclaves". Inspiré par Victor Hugo, Lamartine, Byron et d'autres écrivains romantiques, Castro Alves est l'un des principaux écrivains du Condorisme, mouvement brésilien dans lequel les écrivains évoquent les disparités sociales.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Biographie</h4>
            <p>Schack August Steenberg Krogh est un physiologiste danois de renom, lauréat du prix Nobel de physiologie ou médecine en 1920 pour ses découvertes majeures sur les mécanismes de régulation capillaire et l'irrigation sanguine des muscles.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Formation</h4>
            <p>Il effectue l'essentiel de son parcours académique et de ses recherches au sein de prestigieuses institutions danoises, se passionnant très tôt pour la physiologie animale et humaine.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Recherches et physiologie</h4>
            <p>Formé à l'Université de Copenhague, August Krogh a consacré sa vie à l'étude de la respiration et de la circulation sanguine, concevant lui-même des instruments de mesure novateurs et d'une grande précision.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },


 {
        id: "nina-pastori",
        title: "Niña Pastori",
        publishedDate: "2026-11-27",
        keywords: ["chanteuse", "espagnole", "gitane", "femme", "niña", "pastori", "flamenco"],
        infobox: {
            image: "ninapastori.jpg",
            title: "Niña Pastori 🏆 <br><small>Les 100 personnalités gitanes du XXe siècle</small>",
            details: [ 	
                { label: "Nom complet", value: "María Rosa García García" }, 
                { label: "Naissance", value: "15 janvier 1978<br>San Fernando (Espagne)" },
                { label: "Nationalité", value: "Espagnole" },
                { label: "Parents", value: "José García<br>Pastora García" },
                { label: "Profession", value: "Chanteuse<br>Parolière<br>Interprète" },
                { label: "Albums de référence", value: "Entre Dos Puertos<br>Eres Luz<br>María<br>Joyas Prestadas<br><a href=\"#esperando-verte\" class=\"article-link\">Esperando Verte</a><br>Camino" },
                { label: "Distinction honorifique", value: "<small><strong> 2009 | LATIN GRAMMYs</strong></small><br>Meilleur album de flamenco" }
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>María Rosa García García (<strong>Niña Pastori</strong>) est une <strong>chanteuse de flamenco</strong> espagnole, née le 15 janvier 1978 à San Fernando, en Espagne. Son premier album, <em>Entre dos puertos</em>, est certifié <strong>disque de platine</strong> en quelques mois ; son second opus, intitulé <em>Eres Luz</em>, lui ouvre les portes <strong>d'une carrière internationale</strong>. En 30 ans de carrière, elle a vendu plusieurs millions de disques et atteint un <strong>succès inégalé</strong> pour une artiste flamenca : ses <strong>quatre premiers albums sont certifiés</strong> disque de platine, et <strong>trois albums consécutifs</strong> (<em>Esperando verte</em>, <em>La orilla de mi pelo</em>, <em>Ámame como soy</em>) seront <strong>couronnés par les Latin Grammy Awards</strong>. Ses prestations scéniques, d'une rare intensité, ont contribué au succès de sa musique et inspiré plusieurs générations d'artistes.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Enfance et Premières expériences</h4>
            <p>La Pastori est née le 15 janvier 1978, à San Fernando, en Andalousie, dans la même ville que <strong>Camarón de la Isla</strong>, le plus grand chanteur de flamenco. Son père, José García, était militaire, et sa mère, Pastora, chanteuse : on la surnomme "la Pastori". Enfant, elle chante et participe à nombreux concours de chant. Les habitants la surnomme "Niña Pastori", que l'on pourrait traduire comme "la fille de la Pastori". Dès la fin des années 1980, la jeune Pastori est repérée localement : elle interprète quelques <em>alegrías</em> pour la chaîne Canal Sur. Subjugué par la voix de la Pastori, Camarón de la Isla lui demande de chanter avec lui au Teatro Andalucía de Cádiz. Vers 1993-1994, elle se rend à Madrid avec sa mère, à la recherche de producteurs. Elle est remarquée par Paco Ortega, alors accompagné d'Alejandro Sanz. Cependant, Sanz ne peut assister à l'audition, en raison d'une séance de dédicace. La mère de la Pastori insiste pour que Sanz et Ortega viennent à San Fernando et écoutent ensemble sa fille. Tous deux s'y rendent, et après avoir écouté la jeune chanteuse, Sanz dit à sa mère : Ne vous inquiétez pas, je pense qu'on va la signer dans une maison de disques et enregistrer un album. Effectivement, quelques temps plus tard, la Pastori se rend au Café del Foro, à Madrid, et chante devant les représentants de BMG/Ariola (qui sera racheté par Sony): ils lui proposent de signer un contrat le jour même.  </p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Premiers succès : 1995-1999</h4>
            <p>Elle enregistre au studio Musigrama (Stevie Wonder, Julio Iglesias, Paco de Lucía...) son premier album, intitulé <em>Entre dos puertos</em> (Entre deux ports), publié en 1995. Le single phare du disque, <em>Tú me camelas</em> (Tu m'aimes), est le succès de l'été 1996. Le single rencontre également un succès critique : le son comme le chant forment un mélange de pop accessible et flamenco exigeant, ce qui convainc la presse. 

<div style="display: flex; flex-wrap: wrap; align-items: stretch; gap: 1.75rem; margin: 2.5rem auto; max-width: 95%;">

    <!-- Carte Citation (à droite) -->
    <figure style="flex: 2 1 340px; margin: 0; padding: 1.75rem 2rem; border: 1px solid var(--primary-color); border-radius: 12px; box-shadow: 6px 6px 0px var(--primary-color); background-color: rgba(128, 128, 128, 0.03); display: flex; flex-direction: column; justify-content: space-between;">
        
        <div>
            <!-- Étiquette d'archive -->
            <div aria-hidden="true" style="display: inline-block; margin-bottom: 1rem; padding: 0.15rem 0.6rem; border: 1px solid var(--primary-color); border-radius: 4px; font-family: 'Courier New', Courier, monospace; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--primary-color);">
                Archive Studio · 1995
            </div>

            <!-- Texte de la citation -->
            <blockquote style="margin: 0; font-family: Georgia, serif; font-size: 1.08rem; line-height: 1.7; letter-spacing: 0.01em;">
                « Alejandro (Sanz) est un type très généreux, (...) un compagnon qui m'a donné un grand coup de main. (...) J'ai beaucoup appris, et j'ai connu de très bonnes personnes. J'ai eu la chance d'avoir les meilleurs guitaristes dès le début [...] et pour moi ce fut une très bonne chose. »
            </blockquote>
        </div>

        <!-- Signature et source -->
        <figcaption style="margin-top: 1.35rem; padding-top: 0.85rem; border-top: 1px solid rgba(128, 128, 128, 0.25); display: flex; flex-direction: column; gap: 0.25rem;">
            <span style="font-family: Georgia, serif; font-size: 0.95rem;">
                <strong style="color: var(--primary-color); letter-spacing: 0.04em;">Niña Pastori</strong>, <span style="font-style: italic;">à propos de l'enregistrement de son premier album</span>
            </span>
            <span style="font-family: 'Courier New', Courier, monospace; font-size: 0.78rem; line-height: 1.45;">
                Source : YouTube — <cite style="font-style: normal; text-decoration: underline; text-underline-offset: 3px;">No Me Considero Música, Soy Cantante | Niña Pastori #ESDLB Cap.534</cite> (El Sentido De La Birra con Ricardo Moya)
            </span>
        </figcaption>

    </figure>

</div>

Forte de son succès, la Pastori enchaîne les plateaux télé et les festivals, en Espagne et à l'étranger, notamment le <em>Festival Actual</em> (janvier 1997) et le Printemps de Bourges (France, 15 avril 1997). Elle prépare en parallèle son deuxième opus, <em>Eres luz</em>, produit par Paco Ortega et Alejandro Sanz, publié en août 1998. <em>Cartitas de amor</em>, le premier single, est un succès toujours réclamé par le public. Les rumbas du disques (<em>En una canasta</em>, <em>Eres luz</em>...) sont également appréciées du grand public. Le titre <em>Dos que se quieren</em> (deux qui s'aiment) est composé par <strong>Chabolí</strong>, alors percussionniste du groupe Ketama, pionnier du <em>Nuevo flamenco</em> (Nouveau flamenco). Il donne à la Pastori une empreinte sonore, quasiment inédite : si le son, accessible, était démocratisé dans le paysage musical espagnol, la puissance vocale, la fraîcheur de la Pastori lui donnent un souffle nouveau. La presse salue la performance de la Pastori, qui confirme son succès par une certification platine. Elle se produit à deux reprises au Palacio Municipal de Congresos (Madrid) l'année suivante, et chante <em>Ya no quiero tu querer</em> (Je ne veux plus ton amour), en duo avec <strong>José el Francés</strong>, récemment signé dans la même maison de disques, BMG/Ariola. Le titre ne sort pas officiellement en single, mais uniquement en diffusion radio : le succès fut tel qu'il est, encore aujourd'hui, un des titres les plus écoutés de José el Francés. Par ailleurs, l'album de Francés, <em>Alma</em>, sorti également en 1999, est certifié platine. </p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Consécration et expérimentations : 2000-2005</h4>
           En mai 2003, elle interprète l'<em>Ave Maria</em> au Pape Jean Paul II, alors en voyage apostolique à Madrid, réunissant plus d'un million de spectateurs. </p>

<h4 id="sec-discographie" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Albums studio - Solo</h4>

<div class="disco-wrapper" data-view="strip" id="disco-wrapper">
    <div class="disco-controls">
        <div class="disco-view-switch" role="group" aria-label="Mode d'affichage">
            <button type="button" class="disco-view-btn is-active" data-view="strip" onclick="setDiscoView('disco-wrapper', 'strip', this)">Défilement</button>
            <button type="button" class="disco-view-btn" data-view="grid" onclick="setDiscoView('disco-wrapper', 'grid', this)">Grille</button>
            <button type="button" class="disco-view-btn" data-view="list" onclick="setDiscoView('disco-wrapper', 'list', this)">Liste</button>
        </div>

        <button type="button" class="disco-arrow" id="disco-prev" aria-label="Album précédent" onclick="scrollStrip('disco-strip', 'disco-prev', 'disco-next', -1)">←</button>
        <button type="button" class="disco-arrow" id="disco-next" aria-label="Album suivant" onclick="scrollStrip('disco-strip', 'disco-prev', 'disco-next', 1)">→</button>
    </div>

    <div class="disco-strip" id="disco-strip" onscroll="updateStripArrows('disco-strip', 'disco-prev', 'disco-next')">
        <!-- Tous tes <article class="disco-piece"> viennent ici -->
        <article class="disco-piece">
            <div class="disco-frame">
                <img src="entredospuertos.jpg" alt="Entre dos puertos">
                <span class="disco-year">1996</span>
            </div>
            <h5 class="disco-album-title">Entre dos puertos</h5>
            <span class="disco-sub">Flamenco</span>
<span class="disco-sub">💿Disque de platine</span>
        </article>

<article class="disco-piece">
            <div class="disco-frame">
                <img src="eresluz.jpg" alt="Eres Luz">
                <span class="disco-year">1998</span>
            </div>
            <h5 class="disco-album-title">Eres Luz</h5>
            <span class="disco-sub">Flamenco</span>
<span class="disco-sub">💿Disque de platine</span>
        </article>

        <article class="disco-piece">
            <div class="disco-frame">
                <img src="cañailla.jpg" alt="Cañailla">
                <span class="disco-year">2000</span>
            </div>
            <h5 class="disco-album-title">Cañailla</h5>
            <span class="disco-sub">Flamenco</span>
<span class="disco-sub">💿Disque de platine</span>
        </article>

 <article class="disco-piece">
            <div class="disco-frame">
                <img src="marianinapastori.jpg" alt="María">
                <span class="disco-year">2002</span>
            </div>
            <h5 class="disco-album-title">María</h5>
            <span class="disco-sub">Flamenco<br>Produit par Chaboli</span>
<span class="disco-sub">💿Disque de platine</span>
        </article>

 <article class="disco-piece">
            <div class="disco-frame">
                <img src="nohayquintomalo.jpg" alt="No Hay Quinto Malo">
                <span class="disco-year">2005</span>
            </div>
            <h5 class="disco-album-title">No Hay Quinto Malo</h5>
            <span class="disco-sub">Flamenco<br>Produit par Chaboli</span>
<div class="disco-honour-card">
    <!-- même <svg> gramophone ici -->
    <div class="disco-honour-text">
        <strong class="disco-honour-title">Nomination Latin Grammy</strong>
        <span class="disco-honour-desc">Meilleur album flamenco</span>
    </div>
        </article>

        <article class="disco-piece">
            <div class="disco-frame">
                <img src="joyasprestadas.jpg" alt="Joyas Prestadas">
                <span class="disco-year">2006</span>
            </div>
            <h5 class="disco-album-title">Joyas Prestadas</h5>
            <span class="disco-sub">Flamenco<br>💿Disque de plaine</span>
<div class="disco-honour-card">
    <!-- même <svg> gramophone ici -->
    <div class="disco-honour-text">
        <strong class="disco-honour-title">Nomination Latin Grammy</strong>
        <span class="disco-honour-desc">Meilleur album de pop vocal féminin</span>
    </div>
</div>
        </article>

        <article class="disco-piece">
            <div class="disco-frame">
                <img src="esperandoverte.jpg" alt="Esperando Verte">
                <span class="disco-year">2009</span>
            </div>
            <h5 class="disco-album-title"><a href="#esperando-verte">Esperando Verte</a></h5>
            <span class="disco-sub">Flamenco</span>
           <div class="disco-honour-card disco-honour-win">
    <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
            <linearGradient id="winGoldHorn" x1="14" y1="4" x2="31" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff0b3"/>
                <stop offset="50%" stop-color="#e5b83b"/>
                <stop offset="100%" stop-color="#9e7616"/>
            </linearGradient>
            <linearGradient id="winGoldBase" x1="6" y1="25" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#a67c1e"/>
                <stop offset="100%" stop-color="#6b4c0c"/>
            </linearGradient>
            <radialGradient id="winDisc" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f5d77f"/>
                <stop offset="30%" stop-color="#1a252f"/>
                <stop offset="100%" stop-color="#0f172a"/>
            </radialGradient>
        </defs>

        <!-- Étoile d'éclat discrète (distinction victoire) -->
        <path d="M9 5L9.7 7.1L11.8 7.8L9.7 8.5L9 10.6L8.3 8.5L6.2 7.8L8.3 7.1L9 5Z" fill="#d4af37"/>
        <circle cx="13.5" cy="5.5" r="0.9" fill="#e5b83b"/>

        <!-- Pavillon du gramophone -->
        <path d="M16.5 14.5C15.5 9.5 19.5 4.2 26.5 3.5C28.8 3.3 30.8 4.4 31.6 6.4C32.5 8.5 31.8 11.2 29.8 13.4C27.2 16.2 22.5 17.5 18.5 16.5" fill="url(#winGoldHorn)" stroke="#8c6712" stroke-width="1.1" stroke-linejoin="round"/>
        <ellipse cx="29.3" cy="8.6" rx="2.1" ry="4.6" transform="rotate(-24 29.3 8.6)" fill="#fff7d6" opacity="0.85"/>

        <!-- Bras de lecture -->
        <path d="M16.5 15.5L21.5 19.2L19.8 21.8" stroke="#9e7616" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="19.6" cy="22.1" r="1.5" fill="#f5d77f" stroke="#8c6712" stroke-width="0.8"/>

        <!-- Plateau / disque -->
        <ellipse cx="15.5" cy="23.5" rx="8.5" ry="3.2" fill="url(#winDisc)" stroke="#1a252f" stroke-width="0.8"/>
        <ellipse cx="15.5" cy="23.5" rx="2.2" ry="0.9" fill="#f5d77f"/>

        <!-- Socle doré massif -->
        <path d="M6.5 25.5H25.5L27 28.2V30.5C27 31.1 26.5 31.5 26 31.5H7C6.4 31.5 6 31.1 6 30.5V28.2L6.5 25.5Z" fill="url(#winGoldBase)" stroke="#5c3a1a" stroke-width="0.9" stroke-linejoin="round"/>
        <rect x="7.5" y="27.6" width="18" height="1.3" rx="0.65" fill="#fff0b3" opacity="0.85"/>
    </svg>

    <div class="disco-honour-text">
        <span class="disco-honour-badge">Lauréate · 2009</span>
        <strong class="disco-honour-title">Latin Grammy Award</strong>
        <span class="disco-honour-desc">Meilleur album de flamenco</span>
    </div>
</div>
        </article>

 <article class="disco-piece">
            <div class="disco-frame">
                <img src="laorillademipelo.jpg" alt="La Orilla de mi Pelo">
                <span class="disco-year">2011</span>
            </div>
            <h5 class="disco-album-title"><a href="#la-orilla-de-mi-pelo">La Orilla De Mi  Pelo</a></h5>
            <span class="disco-sub">Flamenco</span>
           <div class="disco-honour-card disco-honour-win">
    <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
            <linearGradient id="winGoldHorn" x1="14" y1="4" x2="31" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff0b3"/>
                <stop offset="50%" stop-color="#e5b83b"/>
                <stop offset="100%" stop-color="#9e7616"/>
            </linearGradient>
            <linearGradient id="winGoldBase" x1="6" y1="25" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#a67c1e"/>
                <stop offset="100%" stop-color="#6b4c0c"/>
            </linearGradient>
            <radialGradient id="winDisc" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f5d77f"/>
                <stop offset="30%" stop-color="#1a252f"/>
                <stop offset="100%" stop-color="#0f172a"/>
            </radialGradient>
        </defs>

        <!-- Étoile d'éclat discrète (distinction victoire) -->
        <path d="M9 5L9.7 7.1L11.8 7.8L9.7 8.5L9 10.6L8.3 8.5L6.2 7.8L8.3 7.1L9 5Z" fill="#d4af37"/>
        <circle cx="13.5" cy="5.5" r="0.9" fill="#e5b83b"/>

        <!-- Pavillon du gramophone -->
        <path d="M16.5 14.5C15.5 9.5 19.5 4.2 26.5 3.5C28.8 3.3 30.8 4.4 31.6 6.4C32.5 8.5 31.8 11.2 29.8 13.4C27.2 16.2 22.5 17.5 18.5 16.5" fill="url(#winGoldHorn)" stroke="#8c6712" stroke-width="1.1" stroke-linejoin="round"/>
        <ellipse cx="29.3" cy="8.6" rx="2.1" ry="4.6" transform="rotate(-24 29.3 8.6)" fill="#fff7d6" opacity="0.85"/>

        <!-- Bras de lecture -->
        <path d="M16.5 15.5L21.5 19.2L19.8 21.8" stroke="#9e7616" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="19.6" cy="22.1" r="1.5" fill="#f5d77f" stroke="#8c6712" stroke-width="0.8"/>

        <!-- Plateau / disque -->
        <ellipse cx="15.5" cy="23.5" rx="8.5" ry="3.2" fill="url(#winDisc)" stroke="#1a252f" stroke-width="0.8"/>
        <ellipse cx="15.5" cy="23.5" rx="2.2" ry="0.9" fill="#f5d77f"/>

        <!-- Socle doré massif -->
        <path d="M6.5 25.5H25.5L27 28.2V30.5C27 31.1 26.5 31.5 26 31.5H7C6.4 31.5 6 31.1 6 30.5V28.2L6.5 25.5Z" fill="url(#winGoldBase)" stroke="#5c3a1a" stroke-width="0.9" stroke-linejoin="round"/>
        <rect x="7.5" y="27.6" width="18" height="1.3" rx="0.65" fill="#fff0b3" opacity="0.85"/>
    </svg>

    <div class="disco-honour-text">
        <span class="disco-honour-badge">Lauréate · 2011</span>
        <strong class="disco-honour-title">Latin Grammy Award</strong>
        <span class="disco-honour-desc">Meilleur album de flamenco</span>
    </div>
</div>
        </article>

 <article class="disco-piece">
            <div class="disco-frame">
                <img src="amamecomosoy.jpg" alt="Amame Como Soy">
                <span class="disco-year">2015</span>
            </div>
            <h5 class="disco-album-title"><a href="#amame-como-soy">Amame Como Soy</a></h5>
            <span class="disco-sub">Flamenco</span>
           <div class="disco-honour-card disco-honour-win">
    <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
            <linearGradient id="winGoldHorn" x1="14" y1="4" x2="31" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff0b3"/>
                <stop offset="50%" stop-color="#e5b83b"/>
                <stop offset="100%" stop-color="#9e7616"/>
            </linearGradient>
            <linearGradient id="winGoldBase" x1="6" y1="25" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#a67c1e"/>
                <stop offset="100%" stop-color="#6b4c0c"/>
            </linearGradient>
            <radialGradient id="winDisc" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f5d77f"/>
                <stop offset="30%" stop-color="#1a252f"/>
                <stop offset="100%" stop-color="#0f172a"/>
            </radialGradient>
        </defs>

        <!-- Étoile d'éclat discrète (distinction victoire) -->
        <path d="M9 5L9.7 7.1L11.8 7.8L9.7 8.5L9 10.6L8.3 8.5L6.2 7.8L8.3 7.1L9 5Z" fill="#d4af37"/>
        <circle cx="13.5" cy="5.5" r="0.9" fill="#e5b83b"/>

        <!-- Pavillon du gramophone -->
        <path d="M16.5 14.5C15.5 9.5 19.5 4.2 26.5 3.5C28.8 3.3 30.8 4.4 31.6 6.4C32.5 8.5 31.8 11.2 29.8 13.4C27.2 16.2 22.5 17.5 18.5 16.5" fill="url(#winGoldHorn)" stroke="#8c6712" stroke-width="1.1" stroke-linejoin="round"/>
        <ellipse cx="29.3" cy="8.6" rx="2.1" ry="4.6" transform="rotate(-24 29.3 8.6)" fill="#fff7d6" opacity="0.85"/>

        <!-- Bras de lecture -->
        <path d="M16.5 15.5L21.5 19.2L19.8 21.8" stroke="#9e7616" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="19.6" cy="22.1" r="1.5" fill="#f5d77f" stroke="#8c6712" stroke-width="0.8"/>

        <!-- Plateau / disque -->
        <ellipse cx="15.5" cy="23.5" rx="8.5" ry="3.2" fill="url(#winDisc)" stroke="#1a252f" stroke-width="0.8"/>
        <ellipse cx="15.5" cy="23.5" rx="2.2" ry="0.9" fill="#f5d77f"/>

        <!-- Socle doré massif -->
        <path d="M6.5 25.5H25.5L27 28.2V30.5C27 31.1 26.5 31.5 26 31.5H7C6.4 31.5 6 31.1 6 30.5V28.2L6.5 25.5Z" fill="url(#winGoldBase)" stroke="#5c3a1a" stroke-width="0.9" stroke-linejoin="round"/>
        <rect x="7.5" y="27.6" width="18" height="1.3" rx="0.65" fill="#fff0b3" opacity="0.85"/>
    </svg>

    <div class="disco-honour-text">
        <span class="disco-honour-badge">Lauréate · 2015</span>
        <strong class="disco-honour-title">Latin Grammy Award</strong>
        <span class="disco-honour-desc">Meilleur album de flamenco</span>
    </div>
</div>
        </article>

<article class="disco-piece">
            <div class="disco-frame">
                <img src="bajotusalas.jpg" alt="Bajo Tus Alas">
                <span class="disco-year">2018</span>
            </div>
            <h5 class="disco-album-title">Bajo Tus Alas</h5>
            <span class="disco-sub">Flamenco</span>
<span class="disco-sub">💿N°1 dès sa sortie </span>
        </article>

 <article class="disco-piece">
            <div class="disco-frame">
                <img src="camino.jpg" alt="Camino">
                <span class="disco-year">2023</span>
            </div>
            <h5 class="disco-album-title"><a href="#camino">Camino</a></h5>
            <span class="disco-sub">Flamenco</span>
           <div class="disco-honour-card disco-honour-win">
    <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
            <linearGradient id="winGoldHorn" x1="14" y1="4" x2="31" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#fff0b3"/>
                <stop offset="50%" stop-color="#e5b83b"/>
                <stop offset="100%" stop-color="#9e7616"/>
            </linearGradient>
            <linearGradient id="winGoldBase" x1="6" y1="25" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#a67c1e"/>
                <stop offset="100%" stop-color="#6b4c0c"/>
            </linearGradient>
            <radialGradient id="winDisc" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#f5d77f"/>
                <stop offset="30%" stop-color="#1a252f"/>
                <stop offset="100%" stop-color="#0f172a"/>
            </radialGradient>
        </defs>

        <!-- Étoile d'éclat discrète (distinction victoire) -->
        <path d="M9 5L9.7 7.1L11.8 7.8L9.7 8.5L9 10.6L8.3 8.5L6.2 7.8L8.3 7.1L9 5Z" fill="#d4af37"/>
        <circle cx="13.5" cy="5.5" r="0.9" fill="#e5b83b"/>

        <!-- Pavillon du gramophone -->
        <path d="M16.5 14.5C15.5 9.5 19.5 4.2 26.5 3.5C28.8 3.3 30.8 4.4 31.6 6.4C32.5 8.5 31.8 11.2 29.8 13.4C27.2 16.2 22.5 17.5 18.5 16.5" fill="url(#winGoldHorn)" stroke="#8c6712" stroke-width="1.1" stroke-linejoin="round"/>
        <ellipse cx="29.3" cy="8.6" rx="2.1" ry="4.6" transform="rotate(-24 29.3 8.6)" fill="#fff7d6" opacity="0.85"/>

        <!-- Bras de lecture -->
        <path d="M16.5 15.5L21.5 19.2L19.8 21.8" stroke="#9e7616" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="19.6" cy="22.1" r="1.5" fill="#f5d77f" stroke="#8c6712" stroke-width="0.8"/>

        <!-- Plateau / disque -->
        <ellipse cx="15.5" cy="23.5" rx="8.5" ry="3.2" fill="url(#winDisc)" stroke="#1a252f" stroke-width="0.8"/>
        <ellipse cx="15.5" cy="23.5" rx="2.2" ry="0.9" fill="#f5d77f"/>

        <!-- Socle doré massif -->
        <path d="M6.5 25.5H25.5L27 28.2V30.5C27 31.1 26.5 31.5 26 31.5H7C6.4 31.5 6 31.1 6 30.5V28.2L6.5 25.5Z" fill="url(#winGoldBase)" stroke="#5c3a1a" stroke-width="0.9" stroke-linejoin="round"/>
        <rect x="7.5" y="27.6" width="18" height="1.3" rx="0.65" fill="#fff0b3" opacity="0.85"/>
    </svg>

    <div class="disco-honour-text">
        <span class="disco-honour-badge">Lauréate · 2023</span>
        <strong class="disco-honour-title">Latin Grammy Award</strong>
        <span class="disco-honour-desc">Meilleur album de flamenco</span>
    </div>
</div>
 <div class="disco-honour-card disco-honour-win disco-honour-emerald">
    <svg width="30" height="30" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <defs>
            <linearGradient id="emeraldHorn" x1="14" y1="4" x2="31" y2="18" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#c6f6d5"/>
                <stop offset="50%" stop-color="#38a169"/>
                <stop offset="100%" stop-color="#1c4532"/>
            </linearGradient>
            <linearGradient id="emeraldBase" x1="6" y1="25" x2="26" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#276749"/>
                <stop offset="100%" stop-color="#1c4532"/>
            </linearGradient>
            <radialGradient id="emeraldDisc" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#9ae6b4"/>
                <stop offset="30%" stop-color="#1a252f"/>
                <stop offset="100%" stop-color="#0f172a"/>
            </radialGradient>
        </defs>

        <!-- Étoile d'éclat discrète -->
        <path d="M9 5L9.7 7.1L11.8 7.8L9.7 8.5L9 10.6L8.3 8.5L6.2 7.8L8.3 7.1L9 5Z" fill="#38a169"/>
        <circle cx="13.5" cy="5.5" r="0.9" fill="#68d391"/>

        <!-- Pavillon du gramophone -->
        <path d="M16.5 14.5C15.5 9.5 19.5 4.2 26.5 3.5C28.8 3.3 30.8 4.4 31.6 6.4C32.5 8.5 31.8 11.2 29.8 13.4C27.2 16.2 22.5 17.5 18.5 16.5" fill="url(#emeraldHorn)" stroke="#1c4532" stroke-width="1.1" stroke-linejoin="round"/>
        <ellipse cx="29.3" cy="8.6" rx="2.1" ry="4.6" transform="rotate(-24 29.3 8.6)" fill="#f0fff4" opacity="0.85"/>

        <!-- Bras de lecture -->
        <path d="M16.5 15.5L21.5 19.2L19.8 21.8" stroke="#2f855a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="19.6" cy="22.1" r="1.5" fill="#9ae6b4" stroke="#1c4532" stroke-width="0.8"/>

        <!-- Plateau / disque -->
        <ellipse cx="15.5" cy="23.5" rx="8.5" ry="3.2" fill="url(#emeraldDisc)" stroke="#1a252f" stroke-width="0.8"/>
        <ellipse cx="15.5" cy="23.5" rx="2.2" ry="0.9" fill="#9ae6b4"/>

        <!-- Socle -->
        <path d="M6.5 25.5H25.5L27 28.2V30.5C27 31.1 26.5 31.5 26 31.5H7C6.4 31.5 6 31.1 6 30.5V28.2L6.5 25.5Z" fill="url(#emeraldBase)" stroke="#1c4532" stroke-width="0.9" stroke-linejoin="round"/>
        <rect x="7.5" y="27.6" width="18" height="1.3" rx="0.65" fill="#c6f6d5" opacity="0.85"/>
    </svg>

    <div class="disco-honour-text">
        <span class="disco-honour-badge">Lauréate · 2024</span>
        <strong class="disco-honour-title">Premios Odeón</strong>
        <span class="disco-honour-desc">Meilleur album de flamenco</span>
    </div>
</div>

        </article>

<article class="disco-piece">
            <div class="disco-frame">
                <img src="feliznavidadnina.jpg" alt="Feliz Navidad">
                <span class="disco-year">2024</span>
            </div>
            <h5 class="disco-album-title">Feliz Navidad</h5>
            <span class="disco-sub">Flamenco</span>
        </article>

 <article class="disco-piece">
            <div class="disco-frame">
                <img src="colorfania.jpg" alt="Color Fania">
                <span class="disco-year">2026</span>
            </div>
            <h5 class="disco-album-title">Color Fania</h5>
            <span class="disco-sub">Flamenco<br>Produit par Chaboli</span>
<div class="disco-honour-card">
    <!-- même <svg> gramophone ici -->
    <div class="disco-honour-text">
        <strong class="disco-honour-title">Nomination Latin Grammy</strong>
        <span class="disco-honour-desc">Meilleur album tropical contemporain</span>
    </div>
        </article>

</div>
</div>

<h4 id="sec-galerie" style="margin: 1.8rem 0 0.4rem 0; color: var(--primary-color); font-weight: 600; letter-spacing: -0.01em;">Galerie</h4>

<div class="disco-wrapper">
<div class="disco-wrapper">
    <div class="disco-controls">
        <button type="button" class="disco-arrow" id="art-prev" aria-label="Œuvre précédente" onclick="scrollGallery(-1)">←</button>
        <button type="button" class="disco-arrow" id="art-next" aria-label="Œuvre suivante" onclick="scrollGallery(1)">→</button>
    </div>

    <div class="disco-strip art-strip" id="art-strip" onscroll="updateGalleryArrows()">
        <article class="disco-piece art-piece">
            <div class="disco-frame art-frame">
                <img src="oeuvre-exemple.jpg" alt="Titre de l'œuvre">
                <span class="disco-year">1889</span>
            </div>

            <h5 class="disco-album-title">Titre de l'œuvre</h5>
            <div class="art-artist">Nom de l'artiste</div>

            <dl class="art-meta">
                <div><dt>Technique</dt><dd>Huile sur toile</dd></div>
                <div><dt>Dimensions</dt><dd>73,7 × 92,1 cm</dd></div>
                <div><dt>Conservation</dt><dd>Museum of Modern Art · New York</dd></div>
            </dl>
        </article>
    </div>
</div>

<h4 id="sec-filmographie" style="margin: 1.8rem 0 0.4rem 0; color: var(--primary-color); font-weight: 600; letter-spacing: -0.01em;">Filmographie</h4>

<div class="disco-wrapper">
    <div class="disco-controls">
        <button type="button" class="disco-arrow" id="film-prev" aria-label="Film précédent" onclick="scrollStrip('film-strip', 'film-prev', 'film-next', -1)">←</button>
        <button type="button" class="disco-arrow" id="film-next" aria-label="Film suivant" onclick="scrollStrip('film-strip', 'film-prev', 'film-next', 1)">→</button>
    </div>

    <div class="disco-strip" id="film-strip" onscroll="updateStripArrows('film-strip', 'film-prev', 'film-next')">
        <article class="disco-piece">
            <div class="disco-frame">
                <img src="film-exemple.jpg" alt="Titre du film">
                <span class="disco-year">2018</span>
            </div>
            <h5 class="disco-album-title">Titre du film</h5>
            <span class="disco-sub">Réal. Nom du réalisateur · Long métrage</span>
            <span class="disco-honour">Sélection officielle · Festival</span>
        </article>
    </div>
</div>

<h4 id="sec-publications" style="margin: 1.8rem 0 0.4rem 0; color: var(--primary-color); font-weight: 600; letter-spacing: -0.01em;">Publications</h4>

<div class="disco-wrapper">
    <div class="disco-controls">
        <button type="button" class="disco-arrow" id="livre-prev" aria-label="Ouvrage précédent" onclick="scrollStrip('livre-strip', 'livre-prev', 'livre-next', -1)">←</button>
        <button type="button" class="disco-arrow" id="livre-next" aria-label="Ouvrage suivant" onclick="scrollStrip('livre-strip', 'livre-prev', 'livre-next', 1)">→</button>
    </div>

    <div class="disco-strip" id="livre-strip" onscroll="updateStripArrows('livre-strip', 'livre-prev', 'livre-next')">
        <article class="disco-piece">
            <div class="disco-frame">
                <img src="livre-exemple.jpg" alt="Titre de l'ouvrage">
                <span class="disco-year">2021</span>
            </div>
            <h5 class="disco-album-title">Titre de l'ouvrage</h5>
            <span class="disco-sub">Nom de l'auteur · Éditions Exemple</span>
            <span class="disco-sub">Essai · 240 p.</span>
        </article>
    </div>
</div>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },


   {
        id: "sofia-kovalevskaia",
        title: "Sofia Kovalevskaïa",
        publishedDate: "2026-09-08",
        keywords: ["scientifique", "russe", "gitane", "femme", "sofia", "kovalevskaïa", "mathématique"],
        infobox: {
            image: "kovalevskaia.jpg",
            title: "Sofia Kovalevskaïa 🏆 <br><small>Les 100 personnalités gitanes du XIXe siècle</small>",
            details: [ 	
                { label: "Nom complet", value: "Sofya Vasilyevna Korvin-Krukovskaya" }, 
                { label: "Naissance", value: "13 novembre 1847<br>Cachoeira (Brésil)" },
                { label: "Décès", value: "6 juillet 1871 <br>(à 24 ans)<br>Salvador, Bahia (Brésil)" },
                { label: "Nationalité", value: "Russe" },
                { label: "Parents", value: "Antônio José Alves<br>Clélia Brasília da Silva Castro" },
                { label: "Profession", value: "Mathématicienne<br>Scientifique<br>Enseignante-chercheuse" },
                { label: "Chefs d'oeuvre", value: "O Navio Negreiro<br>Espumas Flutuantes" },
                { label: "Origine gitane", value: "Maternelle<sup id='source-ref1'><a href='#notes-et-references' onclick=\"document.getElementById('ref-1').scrollIntoView({behavior: 'smooth'}); return false;\"><small><strong>1</strong></small></a></sup>" },
                { label: "Distinction honorifique", value: "<small><strong>1897 (POSTHUME) | SIÈGE N°7</strong></small><br>Patronage de l'Academia Brasileira de Letras" }
            ]
        },
        content: `
            <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
            <p>Talent "volcanique" et "impétueux", Castro Alves est considéré, en seulement 24 ans d'existence, comme l'un des plus grands auteurs brésiliens.</p>

            <h4 id="sec-bio" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Biographie</h4>
            <p>Schack August Steenberg Krogh est un physiologiste danois de renom, lauréat du prix Nobel de physiologie ou médecine en 1920 pour ses découvertes majeures sur les mécanismes de régulation capillaire et l'irrigation sanguine des muscles.</p>

            <h4 id="sec-formation" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Formation</h4>
            <p>Il effectue l'essentiel de son parcours académique et de ses recherches au sein de prestigieuses institutions danoises, se passionnant très tôt pour la physiologie animale et humaine.</p>

            <h4 id="sec-recherches" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Recherches et physiologie</h4>
            <p>Formé à l'Université de Copenhague, August Krogh a consacré sa vie à l'étude de la respiration et de la circulation sanguine, concevant lui-même des instruments de mesure novateurs et d'une grande précision.</p>

            <hr style="margin: 2.5rem 0 1.5rem 0; border: none; border-top: 1px solid #e2e8f0;">

            <h3 id="notes-et-references">Notes et références</h3>
            <ol style="font-size: 0.9rem; color: #666; padding-left: 1.2rem; line-height: 1.6;">
                <li id="ref-1">
                    Généalogie et histoire des familles, notice biographique sur les origines familiales. 
                    <a href="#source-ref1" onclick="document.getElementById('source-ref1').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
                <li id="ref-2">
                    Royal Society Publishing, <i>Biographical Memoirs of Fellows of the Royal Society</i> — Notice biographique et travaux scientifiques. 
                    <a href="#source-ref2" onclick="document.getElementById('source-ref2').scrollIntoView({behavior: 'smooth'}); return false;" style="text-decoration: none; color: var(--secondary-color); font-weight: bold;"> ↩</a>
                </li>
            </ol>
        `
    },

    {
        id: "paca-torres",
        title: "Paca Torres",
        publishedDate: "2026-11-08",
        keywords: ["paca", "torres", "poétesse", "femme", "gitane", "espagnole", "littérature"],
        infobox: {
            image: "paca.png",
            title: "Paca Torres 🏆 <br><small>Les 100 personnalités gitanes du XXe siècle</small>",
            details: [
                { label: "Nom complet", value: "Francisca Torres Fernández" }, 
                { label: "Naissance", value: "15 avril 1962<br>Écija (Espagne)" },
                { label: "Nationalité", value: "Espagnole" },
                { label: "Activité", value: "Poétesse, Rhapsode" },
                { label: "Langue d'écriture", value: "Espagnol" },
                { label: "Œuvres majeures", value: "Verde y Azul<br>La libertad de una mujer gitana<br>Sentimientos y sueños" }
            ]
        },
        content: `
             <h4 id="sec-intro" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Introduction</h4>
<p>Pionnière, anticonformiste et ancrée dans la pure tradition de la poésie, Paca Torres est la première poétesse gitane d'Espagne à publier un livre.</p>
            <h4 id="sec-parcours" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Parcours et engagement</h4>
            <p>À travers une voix profondément lyrique et engagée, Paca Torres célèbre la culture, la liberté et l'identité du peuple gitan, tout en brisant les barrières littéraires traditionnelles.</p>
            
            <h4 id="sec-oeuvres" style="margin: 1.5rem 0 0.5rem 0; color: var(--primary-color);">Chefs-d'œuvre littéraires</h4>
            <p>On retient des œuvres majeures telles que <em>Verde y Azul</em> et <em>La libertad de una mujer gitana</em>, qui occupent une place de choix dans le patrimoine poétique contemporain.</p>
        `
    }
];

function searchArticles(query) {
    if (!query) return;
    const cleanQuery = query.toLowerCase().trim();
    return articlesRepository.filter(article => {
        return article.title.toLowerCase().includes(cleanQuery) || 
               (article.content && article.content.toLowerCase().includes(cleanQuery)) ||
               article.keywords.some(keyword => keyword.includes(cleanQuery));
    });
}