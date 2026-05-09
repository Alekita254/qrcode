export const COLORS = [
  { name: 'Black', value: '#000000', class: 'bg-black' },
  { name: 'Green', value: '#2ECC71', class: 'bg-[#2ECC71]' },
  { name: 'Orange', value: '#F97316', class: 'bg-orange-500' },
  { name: 'Purple', value: '#A855F7', class: 'bg-purple-500' },
  { name: 'Blue', value: '#3B82F6', class: 'bg-blue-500' },
];

export default function ColorPicker({ selectedColor, onColorSelect }) {
  return (
    <div className="w-full mb-8">
      <p className="uppercase tracking-widest text-[10px] text-white/50 font-bold mb-4 text-center">Just Draw It</p>
      <div className="flex justify-center gap-4">
        {COLORS.map((color) => (
          <button
            key={color.name}
            onClick={() => onColorSelect(color.value)}
            className={`w-8 h-8 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
              selectedColor === color.value 
                ? 'border-white scale-125 shadow-[0_0_15px_rgba(255,255,255,0.5)]' 
                : 'border-transparent hover:scale-110 opacity-70 hover:opacity-100'
            } ${color.class}`}
            aria-label={`Select ${color.name}`}
          />
        ))}
      </div>
    </div>
  );
}
