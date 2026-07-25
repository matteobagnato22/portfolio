import {useT} from '../i18n';
import {SectionHeader} from './SectionHeader';

export function SkillsSection() {
    const {skillsSectionText: t} = useT();
    return <section className="section-shell practice-section"><SectionHeader label={t.label} title={t.title}
                                                                              intro={t.intro}/>
        <div className="practice-list">{t.practices.map((practice, index) => <article key={practice.title}>
            <span>{String(index + 1).padStart(2, '0')}</span><h3>{practice.title}</h3><p>{practice.text}</p>
        </article>)}</div>
    </section>;
}
