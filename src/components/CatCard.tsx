import type { Cat } from "../types/cat";

interface Props {
    cat: Cat;
}

const CatCard = ({ cat }: Props) => {
    return (
        <div className="w-full max-w-md mx-auto bg-white/90 backdrop-blur rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">

            <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-auto object-cover"
            />

            <div className="p-6 space-y-4">
                {/* Title */}
                <h2 className="text-2xl font-semibold text-gray-800 tracking-tight">
                    {cat.name}
                </h2>

                {/* Info */}
                <div className="text-sm text-gray-600 space-y-1 leading-relaxed">
                    <p><span className="font-medium text-gray-700">Origin:</span> {cat.origin}</p>
                    <p><span className="font-medium text-gray-700">Life Span:</span> {cat.life_span} yrs</p>
                    <p><span className="font-medium text-gray-700">Temperament:</span> {cat.temperament}</p>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-700 leading-relaxed">
                    {cat.description}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                    <div className="flex items-center justify-center bg-gray-100 rounded-lg py-2 text-xs text-gray-700">
                        <span>🧠</span>
                        <span className="font-medium">{cat.intelligence}</span>
                    </div>
                    <div className="flex items-center justify-center bg-gray-100 rounded-lg py-2 text-xs text-gray-700">
                        <span>❤️</span>
                        <span className="font-medium">{cat.affection_level}</span>
                    </div>
                    <div className="flex items-center justify-center bg-gray-100 rounded-lg py-2 text-xs text-gray-700">
                        <span>⚡</span>
                        <span className="font-medium">{cat.energy_level}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CatCard;