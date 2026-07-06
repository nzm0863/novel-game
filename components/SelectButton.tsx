type SelectButtonProps = {
  choices: string[];
};

export default function SelectButton({
  choices,
}: SelectButtonProps) {
  return (
    <div className="absolute inset-x-0 top-10 flex flex-col items-center gap-6 z-10">
      {choices.map((choice) => (
        <button
          key={choice}
          className="w-160 h-30 rounded-lg bg-white/80 p-3 hover:bg-pink-200 text-blue-500 text-3xl font-semibold transition duration-200 hover:scale-105 cursor-pointer"
        >
          {choice}
        </button>
      ))}
    </div>
  );
}