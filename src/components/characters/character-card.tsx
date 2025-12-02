import Link from "next/link";
import Image from "next/image";
import type { Character } from "@/lib/types";
import { getPlaceholderImage } from "@/lib/images";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const image = getPlaceholderImage(character.imageId);

  return (
    <Link href={`/dashboard/characters/${character.slug}`}>
      <Card className="overflow-hidden group hover:border-primary transition-colors">
        <CardContent className="p-0">
          <div className="relative aspect-[3/4]">
            <Image
              src={image.imageUrl}
              alt={`Portrait of ${character.name}`}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
              <h3 className="font-bold font-headline truncate">{character.name}</h3>
               <Badge variant={character.rarity === 'S' ? 'secondary' : 'default'} className={`mt-1 ${character.rarity === 'S' ? 'bg-accent text-accent-foreground' : 'bg-primary'}`}>
                {character.rarity}-Rank
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
