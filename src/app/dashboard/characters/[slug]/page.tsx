import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { characters, equipment } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/images";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import type { Stat } from "@/lib/types";
import { Shield, Heart, Swords, Zap, Star, Atom, Hammer } from "lucide-react";

async function getCharacter(slug: string) {
  return characters.find((c) => c.slug === slug);
}

const statIcons: Record<Stat, React.ReactNode> = {
    'HP': <Heart className="h-4 w-4 text-primary" />,
    'ATK': <Swords className="h-4 w-4 text-primary" />,
    'DEF': <Shield className="h-4 w-4 text-primary" />,
    'CRIT Rate': <Star className="h-4 w-4 text-primary" />,
    'CRIT DMG': <Zap className="h-4 w-4 text-primary" />,
    'Impact': <Hammer className="h-4 w-4 text-primary" />,
    'Anomaly Mastery': <Atom className="h-4 w-4 text-primary" />,
};

export default async function CharacterDetailPage({ params }: { params: { slug: string } }) {
  const character = await getCharacter(params.slug);

  if (!character) {
    notFound();
  }

  const image = getPlaceholderImage(character.imageId);
  const recommendedEngine = equipment.find(e => e.type === "W-Engine");
  const recommendedDisks = equipment.filter(e => e.type === "Disk Drive").slice(0, 2);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3 lg:w-1/4">
          <Card className="overflow-hidden sticky top-20">
            <div className="relative aspect-[3/4]">
              <Image
                src={image.imageUrl}
                alt={`Portrait of ${character.name}`}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            </div>
          </Card>
        </div>
        <div className="w-full md:w-2/3 lg:w-3/4">
          <div className="flex flex-col gap-2">
            <Badge variant={character.rarity === 'S' ? 'secondary' : 'default'} className="w-fit text-sm">
                {character.rarity}-Rank {character.role}
            </Badge>
            <h1 className="text-4xl font-bold font-headline tracking-tight">{character.name}</h1>
            <p className="text-lg text-muted-foreground">{character.faction}</p>
            <p className="max-w-prose text-neutral-300 mt-4">{character.description}</p>
          </div>
          
          <Separator className="my-6" />

          <Tabs defaultValue="stats">
            <TabsList className="mb-4">
              <TabsTrigger value="stats">Stats & Skills</TabsTrigger>
              <TabsTrigger value="builds">Recommended Builds</TabsTrigger>
            </TabsList>
            <TabsContent value="stats">
              <Card>
                <CardHeader>
                  <CardTitle>Base Stats & Skills</CardTitle>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Base Stats (Lv. 80)</h4>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                      {Object.entries(character.baseStats).map(([stat, value]) => (
                        <div key={stat} className="flex items-center gap-2">
                          <div className="p-1.5 bg-muted rounded-md neon-orange">{statIcons[stat as Stat]}</div>
                          <div>
                            <p className="text-sm text-muted-foreground">{stat}</p>
                            <p className="font-semibold">{value.toLocaleString()}{stat === 'CRIT Rate' || stat === 'CRIT DMG' ? '%' : ''}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Core Skills</h4>
                    <div className="space-y-3">
                        {character.skills.map(skill => (
                            <div key={skill.name}>
                                <p className="font-semibold">{skill.name}</p>
                                <p className="text-sm text-muted-foreground">{skill.description}</p>
                            </div>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="builds">
                <Card>
                    <CardHeader>
                        <CardTitle>Example DPS Build</CardTitle>
                        <CardDescription>A standard build focusing on maximizing damage output.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h4 className="font-semibold mb-2">W-Engine</h4>
                            {recommendedEngine && <EquipmentItem item={recommendedEngine}/>}
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Disk Drives (Set of 6)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {recommendedDisks.map(disk => (
                                    <div key={disk.id} className="flex items-center gap-4">
                                        <div className="font-bold text-lg text-primary">4x</div>
                                        <EquipmentItem item={disk} />
                                    </div>
                                ))}
                                {recommendedDisks.length > 1 &&
                                  <div className="flex items-center gap-4">
                                      <div className="font-bold text-lg text-primary">2x</div>
                                      <EquipmentItem item={recommendedDisks[1]} />
                                  </div>
                                }
                            </div>
                        </div>
                         <Button className="w-full md:w-auto" asChild>
                            <Link href={`/dashboard/builds/create?character=${character.slug}`}>
                                Create Your Own Build
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

function EquipmentItem({ item }: { item: (typeof equipment)[0] }) {
    const img = getPlaceholderImage(item.imageId);
    return (
        <div className="flex items-center gap-4 p-3 rounded-md bg-muted/50 w-full">
            <Image src={img.imageUrl} alt={item.name} width={48} height={48} className="rounded-md" data-ai-hint={img.imageHint} />
            <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted-foreground">{item.bonuses.map(b => `${b.isPercentage ? '+' : ''}${b.value}${b.isPercentage ? '%' : ''} ${b.stat}`).join(' / ')}</p>
            </div>
        </div>
    )
}
