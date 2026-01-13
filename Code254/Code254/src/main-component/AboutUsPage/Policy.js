import React from 'react';
import sIcon1 from '../../images/icons/icon_clock.svg';
import sIcon2 from '../../images/icons/icon_dart_board_2.svg';
import sIcon3 from '../../images/icons/icon_target.svg';

const Policy = [
  {
    title: 'Our Story',
    subTitle: 'Since 2015, Code254 has been sparking creativity and coding magic for kids and teens. We love turning ideas into apps, games, and cool projects!',
    icon: sIcon1,
  },
  {
    title: 'Our Mission',
    subTitle: 'We aim to make coding fun, easy, and exciting! Every student gets to explore tech, build projects, and discover their inner innovator.',
    icon: sIcon2,
  },
  {
    title: 'Our Vision',
    subTitle: 'We dream of a world where every kid can code, create, and shine. At Code254, we empower young minds to design the future.',
    icon: sIcon3,
  },
];

const PolicySection = () => {
  return (
    <section className="policy_section bg-light py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section_title">Why Kids Love Code254</h2>
          <p className="section_subtitle">
            Fun learning, exciting projects, and the coolest coding adventures!
          </p>
        </div>
        <div className="row">
          {Policy.map((policy, index) => (
            <div className="col-lg-4 mb-4" key={index}>
              <div className="iconbox_block text-center p-4 border rounded shadow-sm hover-scale">
                <div className="iconbox_icon mb-3">
                  <img src={policy.icon} alt={`${policy.title} Icon`} width="60" />
                </div>
                <div className="iconbox_content">
                  <h3 className="iconbox_title mb-2">{policy.title}</h3>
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

export default PolicySection;
