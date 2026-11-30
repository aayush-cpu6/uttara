import SectionLabel from './SectionLabel';
import FilmCard from './FilmCard';
import {films} from '@/data/films';
export default function FilmsSection(){return <section className="ref-films moving" id="films"><div className="ref-films-head"><SectionLabel>03 / MOVING MEMORIES</SectionLabel><div><h2>Films, <i>in motion.</i></h2></div><p>Three moments, kept moving.<br/>Hover to play · click to open.</p></div><div className="film-cards film-stage">{films.map(f=><FilmCard key={f.id} film={f}/>)}</div></section>}
