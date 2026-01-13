import React from 'react';
import sIcon1 from '../../images/icons/icon_doc.svg';
import sIcon2 from '../../images/icons/icon_analysis.svg';
import sIcon3 from '../../images/icons/icon_headphone_2.svg';

const Plans = [
    {
        title: 'Starter Plan',
        price: '$29/mo',
        features: [
            'Beginner coding lessons',
            'Weekly exercises',
            'Parent dashboard access',
            'Gamified rewards'
        ]
    },
    {
        title: 'Pro Plan',
        price: '$59/mo',
        features: [
            'Everything in Starter',
            'Live 1-on-1 tutoring sessions',
            'Extra coding challenges',
            'Certificates for completed projects'
        ]
    },
    {
        title: 'Mentor Plan',
        price: '$99/mo',
        features: [
            'Full curriculum access',
            'Regular mentorship calls',
            'Advanced projects & portfolio',
            'Access to competitions'
        ]
    }
];

const Policy = [
    {
        title: 'Rich Documentation',
        subTitle: 'Step-by-step guides for both parents and kids, making learning easy and fun.',
        icon: sIcon1,
    },
    {
        title: 'Fastest Delivery',
        subTitle: 'Instant access to all course content and materials after enrollment.',
        icon: sIcon2,
    },
    {
        title: 'Lifetime Support',
        subTitle: 'Continuous support for both students and parents as they progress.',
        icon: sIcon3,
    },
    {
        title: 'Gamified Rewards',
        subTitle: 'Kids earn points, badges, and incentives for completing lessons.',
        icon: sIcon1,  // reused existing icon
    },
    {
        title: 'Parent Dashboard',
        subTitle: 'Track your child’s progress, assignments, and achievements in real-time.',
        icon: sIcon2,  // reused existing icon
    }
];

const PricingSection = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section className="pricing_section section_space bg-light">
            <div className="container">

                {/* Hero / Intro */}
                <div className="row justify-content-center text-center mb-5">
                    <div className="col-lg-8">
                        <h2 className="heading_text mb-3">Learn Coding, Build Skills, Earn Rewards</h2>
                        <p className="heading_description mb-0">
                            Parents and kids can join our interactive coding programs. Self-paced lessons, live tutoring, gamified rewards, and homeschooling made simple!
                        </p>
                    </div>
                </div>

                {/* Plans / Pricing Cards */}
                <div className="row g-4 mb-5">
                    {Plans.map((plan, idx) => (
                        <div className="col-lg-4 col-md-6" key={idx}>
                            <div className="pricing_card shadow-sm rounded p-4 text-center hover-scale bg-white">
                                <h3 className="plan_title mb-3">{plan.title}</h3>
                                <h4 className="plan_price mb-4">{plan.price}</h4>
                                <ul className="plan_features list-unstyled mb-4">
                                    {plan.features.map((feature, fidx) => (
                                        <li key={fidx} className="mb-2">
                                            <i className="fa-solid fa-check text-success me-2"></i> {feature}
                                        </li>
                                    ))}
                                </ul>
                                <button className="btn btn-primary btn-lg" onClick={scrollToTop}>Enroll Now</button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Policy / Key Benefits */}
                <div className="heading_block mb-4 text-center">
                    <h2 className="heading_text mb-3">Why Choose Us</h2>
                    <p className="heading_description mb-0">
                        Our programs combine fun, learning, and rewards for kids. Parents get a clear overview of progress and results.
                    </p>
                </div>
                <div className="row pricing_policy_wrap">
                    {Policy.map((policy, pitem) => (
                        <div className="col-lg-4 col-md-6 mb-4" key={pitem}>
                            <div className="iconbox_block shadow-sm rounded p-3 text-center hover-scale bg-white">
                                <div className="iconbox_icon mb-3">
                                    <img src={policy.icon} alt="Icon" />
                                </div>
                                <div className="iconbox_content">
                                    <h4 className="iconbox_title mb-2">{policy.title}</h4>
                                    <p className="mb-0">{policy.subTitle}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default PricingSection;
