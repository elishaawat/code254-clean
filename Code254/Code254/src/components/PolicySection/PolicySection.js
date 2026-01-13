import React from 'react';
import sIcon1 from '../../images/icons/icon_user_check.svg'
import sIcon2 from '../../images/icons/icon_headphone.svg'
import sIcon3 from '../../images/icons/icon_dollar.svg'

// Kid-friendly content
const Policy = [
    {
        title: 'Awesome Mentors',
        subTitle: 'Fun and friendly teachers who help you learn coding and create cool stuff.',
        icon: sIcon1,
    },
    {
        title: 'Quick Help',
        subTitle: 'Have a question? We are super fast to answer and guide you anytime.',
        icon: sIcon2,
    },
    {
        title: 'Affordable Fun',
        subTitle: 'Learn amazing tech skills without spending too much.',
        icon: sIcon3,
    },
]

const PolicySection = (props) => {
    return (
        <section className="policy_section">
            <div className="container">
                <div className="row">
                    {Policy.map((policy, pitem) => (
                        <div className="col-lg-4" key={pitem}>
                            <div className="iconbox_block layout_icon_left">
                                <div className="iconbox_icon bg-secondary-subtle">
                                    <img src={policy.icon} alt="Policy Icon" />
                                </div>
                                <div className="iconbox_content">
                                    <h3 className="iconbox_title">{policy.title}</h3>
                                    <p className="mb-0">{policy.subTitle}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PolicySection;
