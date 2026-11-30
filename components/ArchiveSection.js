import SectionLabel from './SectionLabel';
import PhotoButton from './PhotoButton';
import {photos} from '@/data/photos';
export default function ArchiveSection(){return <section className="ref-hero archive-hero" id="archive"><div className="ref-hero-copy hero-copy"><SectionLabel>01 / THE ARCHIVE</SectionLabel><h1>Weddings</h1><p>Stories gathered in light, movement and memory.</p></div><div className="ref-prints scatter" aria-label="Interactive wedding archive">{photos.slice(0,9).map(p=><PhotoButton key={p.id} photo={p}/>)}</div><div className="ref-bottom hero-foot"><span>MOVE THROUGH THE ARCHIVE</span><span>↓</span><span>30 FRAMES</span></div></section>}
