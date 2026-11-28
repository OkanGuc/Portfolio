import React from 'react'
import styles from './ProjectsStyles.module.css'
import excursion from '../../assets/excursion.png'
import ProjectCard from '../../common/ProjectCard'
import DiamondBallZ from '../../assets/DiamondBallZ.jpg'
import DiamondApk from '../../assets/DiamondBallsZ.apk'
import FasCars from '../../assets/FasCars.jpg'
import FasCarsApk from '../../assets/FasCars.apk'
import serpentarium from '../../assets/serpentarium.jpg'
import jeudetir from '../../assets/jeudetir.jpg'
import OGSite from '../../assets/OGSite.png'
import chezmire from '../../assets/chezmire.png'
import taskmanager from '../../assets/taskmanager.png'
import goclean from '../../assets/goclean.jpg'
import mcbatiment from '../../assets/mcbatiment.jpg'
import icm from '../../assets/icm.jpg'
import nordestbatiment from '../../assets/nordestbatiment.jpg'
import carnetmuscu from '../../assets/carnetmuscu.jpg'
import weddingthem from '../../assets/weddingthem.jpg'
import tontine from '../../assets/tontine.jpg'
function Projects() {
  return (
    <section id="projects" className="wrapper">
        <div className="sectionHeader">
            <p className="eyebrow">Réalisations</p>
            <h2 className="sectionTitle">Projets</h2>
            <p className="sectionLead">Une sélection d’applications web et mobiles, du site vitrine à l’application full-stack déployée en production.</p>
        </div>
        <div className={styles.grid}>

            <ProjectCard
            src={nordestbatiment}
            link='https://nordestbatiment.fr/'
            h3='Nord Est Bâtiment'
            p="Site vitrine WordPress pour une entreprise de maçonnerie et gros œuvre à Bischwiller · Prestations, réalisations, demande de devis · SEO local · Site en production"
            />

            <ProjectCard
            src={tontine}
            link='https://github.com/OkanGuc/Portfolio/releases/download/tontine-app-v1.0.0/TontineApp.apk'
            cta="Télécharger l'APK"
            h3='Tontine App'
            p="Application mobile Android de gestion de tontines entre proches · Invitation par code, suivi des tours et des paiements, notifications · React Native, Expo, TypeScript, Firebase"
            />

            <ProjectCard
            src={icm}
            link='https://icm-amenagement.fr/'
            h3='ICM Aménagement'
            p="Site vitrine WordPress sur thème sur-mesure pour une entreprise d'aménagement extérieur à Bischwiller · Terrassement, pavage, location de mini-pelle · SEO local"
            />

            <ProjectCard
            src={goclean}
            link='https://dulcet-cupcake-e1cbab.netlify.app/'
            h3='Go Clean 89'
            p="Site et système de réservation en ligne pour une entreprise de detailing automobile à Sens · React, Firebase, EmailJS · Espace client et back-office admin"
            />
            <ProjectCard
            src={mcbatiment}
            link='https://www.mc-batiment.fr/'
            h3='MC Bâtiment'
            p="Site vitrine WordPress sur thème sur-mesure pour une entreprise du bâtiment à Bitche · SEO local, galerie avant/après, actualités · Site en production"
            />

                        <ProjectCard
            src={carnetmuscu}
            link='https://muscutoji.netlify.app/#/seances'
            h3='Carnet de muscu'
            cta="Voir l'app"
            p="Web app mobile (PWA) de suivi de musculation · Séances, minuteur de repos, records, courbes de progression · React, TypeScript, Three.js (haltère 3D animée) · Hors ligne avec IndexedDB"
            />

            <ProjectCard
            src={weddingthem}
            link='https://weddingthem.netlify.app/'
            h3='Organisateur de mariage'
            cta='Voir la maquette'
            p="Maquette de site one-page pour une entreprise de décoration et d'organisation de mariage · Le visiteur choisit sa couleur et tout le site change de thème · React, Tailwind CSS, Three.js"
            />

            <ProjectCard
            src={taskmanager}
            link='https://task-managerok.netlify.app/'
            h3='task manager'
            p="Développement d'une application web full-stack de gestion de tâches. React, Node.js, Express, MySQL. Déployée en production sur Netlify et Render."
            />
            <ProjectCard
              src={chezmire}
              link='https://chez-mire-bischwiller.fr/'
              h3='Chez MIRE'
              p="Site vitrine WordPress pour une épicerie locale · SEO local, responsive, formation client"
            />
            <ProjectCard
              src={OGSite}
              link='https://okan-deneyim.site'
              h3='OG Site'
              p="Site personnel développé avec WordPress"
            />
            <ProjectCard 
            src={excursion} 
            link='https://sites.freeboxos.fr/Excursion/' 
            h3="Excursion"
            p="Site web de gestion d'excursions réservé aux membres de l'UHA · HTML / CSS / JavaScript"
            />
            <ProjectCard 
            src={DiamondBallZ} 
            link={DiamondApk}
            download
            cta="Télécharger l'APK"
            h3="Diamond Ball Z"
            p="Jeu mobile Android inspiré de Bejeweled avec un univers Dragon Ball Z · Développé en React Native"
            />
            <ProjectCard 
            src={FasCars} 
            link={FasCarsApk}
            download
            cta="Télécharger l'APK"
            h3="FasCars"
            p="Application mobile de gestion de parc automobile · Développée en React Native avec API REST et base de données · Livrée en 4 mois, déployée en production"
            />
            <ProjectCard 
            src={serpentarium} 
            link="https://serpentarium.okan-g.fr/index.php?page=accueil"
            h3="Serpentarium"
            p="Site web vitrine pour un élevage de serpents · HTML / CSS / PHP"
            />
            <ProjectCard
            src={jeudetir}
            link="https://jeu-de-tir-okan-guc.netlify.app/"
            h3="Jeu de tir"
            p="Mini-jeu JavaScript avec cible mobile · Développé en vanilla JS"
            />
        </div>
    </section>
  )
}

export default Projects