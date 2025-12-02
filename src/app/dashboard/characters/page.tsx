import { CharacterCard } from "@/components/characters/character-card";
import { characters } from "@/lib/data";

export default function CharactersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Characters</h1>
        <p className="text-muted-foreground">
          Browse detailed guides for every agent in New Eridu.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}
