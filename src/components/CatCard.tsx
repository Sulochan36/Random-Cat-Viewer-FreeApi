import type { Cat } from "../types/cat";


interface Props {
    cat: Cat;
}

const CatCard = ({ cat }: Props) => {
    return (
        <div className="card">
            <img width={300} height={300} src={cat.image} alt={cat.name} />

            <h2>{cat.name}</h2>
            <p><strong>Origin:</strong> {cat.origin}</p>
            <p><strong>Life Span:</strong> {cat.life_span} years</p>
            <p><strong>Temperament:</strong> {cat.temperament}</p>
            <p>{cat.description}</p>

            <div className="stats">
                <span>🧠 Intelligence: {cat.intelligence}</span>
                <span>❤️ Affection: {cat.affection_level}</span>
                <span>⚡ Energy: {cat.energy_level}</span>
            </div>
        </div>
    );
};

export default CatCard;