import SectionLabel from './SectionLabel';
import FilmCard from './FilmCard';
import {films} from '@/data/films';

export default function FilmsSection(){
  return <section className="ref-films moving" id="films">
    <div className="ref-films-head">
      <div>
        <SectionLabel>03 / MOVING MEMORIES</SectionLabel>
        <h2>Films, <i>in motion.</i></h2>
      </div>
      <p>Three moments, kept moving.<br/>Click a frame to watch the full film.</p>
    </div>
    <div className="film-cards film-stage" aria-label="Wedding films">
      {films.map(f=><FilmCard key={f.id} film={f}/>)}
    </div>
    <div className="film-stage-line" aria-hidden="true"/>
  </section>
}
