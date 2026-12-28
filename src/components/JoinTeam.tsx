import teamPerfume from '../assets/team-perfume.jpg'
import teamHearts from '../assets/team-hearts.svg'
import teamHeartLines from '../assets/team-heart-lines.svg'
import { brand } from '../data'
import './JoinTeam.css'

type Props = {
  /** white on the Contact Us page, blush pink on the Service Menu page */
  tone?: 'white' | 'blush'
}

export default function JoinTeam({ tone = 'white' }: Props) {
  return (
    <section className={`join-team join-team--${tone}`}>
      <div className="stage">
        <img className="join-team__hearts" src={teamHearts} alt="" />
        <img className="join-team__heart-lines" src={teamHeartLines} alt="" />
        <h2 className="section-title join-team__title">Join Our Team</h2>
        <p className="join-team__text">Send us an email and tell us a little about yourself</p>
        <a className="join-team__email" href={`mailto:${brand.careersEmail}`}>
          {brand.careersEmail}
        </a>
        <img className="join-team__photo" src={teamPerfume} alt="" />
      </div>
    </section>
  )
}
