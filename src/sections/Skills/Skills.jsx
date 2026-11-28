import styles from './SkillsStyles.module.css'
import SkillList from '../../common/SkillList'

function Skills() {
  return (
    <section id="skills" className="wrapper">
        <div className="sectionHeader">
            <p className="eyebrow">Compétences</p>
            <h2 className="sectionTitle">Skills</h2>
        </div>
        <div className={styles.grid}>
            <SkillList title="Front-end" skills={['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Three.js', 'Tailwind CSS']} />
            <SkillList title="Back-end & données" skills={['Node.js', 'Express', 'PHP', 'Laravel', 'MySQL', 'Firebase', 'Firestore']} />
            <SkillList title="Mobile & langages" skills={['React Native', 'Expo', 'NativeWind', 'PWA', 'Android', 'Java', 'Python']} />
            <SkillList title="CMS & SEO" skills={['WordPress', 'Elementor', 'Thèmes sur-mesure', 'SEO local']} />
            <SkillList title="IA & automatisation" skills={['API LLM', 'Prompt engineering', 'n8n', 'Claude Code']} />
            <SkillList title="Outils" skills={['Git', 'Vite', 'Jest', 'Redux', 'Bootstrap', 'Netlify']} />
        </div>
    </section>
  );
}

export default Skills;
