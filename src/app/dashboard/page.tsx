import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlusCircle } from "lucide-react";
import { characters, savedBuilds } from "@/lib/data";
import { CharacterCard } from "@/components/characters/character-card";

export default function DashboardPage() {
  const featuredCharacters = characters.slice(0, 5);
  const recentBuilds = savedBuilds.slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome, Proxy</h1>
        <p className="text-muted-foreground">
          Here&apos;s your nexus of Zenless Zone Zero intelligence.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Featured Characters</CardTitle>
            <CardDescription>Get started with guides for these popular agents.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {featuredCharacters.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Builds</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/dashboard/builds">
                  View All <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <CardDescription>Your latest saved character configurations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {recentBuilds.length > 0 ? (
                recentBuilds.map(build => {
                    const char = characters.find(c => c.id === build.characterId);
                    return (
                        <div key={build.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted">
                            <div>
                                <p className="font-semibold">{build.name}</p>
                                <p className="text-sm text-muted-foreground">{char?.name}</p>
                            </div>
                            <Button variant="outline" size="sm" asChild>
                                <Link href={`/dashboard/builds/create?buildId=${build.id}`}>Edit</Link>
                            </Button>
                        </div>
                    )
                })
             ) : (
                <div className="text-center text-muted-foreground py-8">
                    <p>No builds saved yet.</p>
                </div>
             )}
             <Button variant="outline" className="w-full" asChild>
                <Link href="/dashboard/builds/create">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Build
                </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
