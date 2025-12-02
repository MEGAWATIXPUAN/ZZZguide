"use client";

import Link from "next/link";
import { PlusCircle, Trash2, Edit, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { characters, savedBuilds as defaultBuilds } from "@/lib/data";
import type { SavedBuild } from "@/lib/types";
import Image from "next/image";
import { getPlaceholderImage } from "@/lib/images";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

export default function MyBuildsPage() {
  const [builds, setBuilds] = useLocalStorage<SavedBuild[]>("saved-builds", defaultBuilds);
  const [isMounted, setIsMounted] = useState(false);

  // Prevent hydration mismatch
  useState(() => {
    setIsMounted(true);
  }, []);

  const deleteBuild = (id: string) => {
    setBuilds(builds.filter((b) => b.id !== id));
  };

  if (!isMounted) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">My Builds</h1>
          <p className="text-muted-foreground">Manage your saved character configurations.</p>
        </div>
        <div className="text-center py-12 text-muted-foreground">Loading builds...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight">My Builds</h1>
          <p className="text-muted-foreground">Manage your saved character configurations.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/builds/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create Build
          </Link>
        </Button>
      </div>

      {builds.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {builds.map((build) => {
            const character = characters.find((c) => c.id === build.characterId);
            if (!character) return null;
            const image = getPlaceholderImage(character.imageId);

            return (
              <Card key={build.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{build.name}</CardTitle>
                      <CardDescription>{character.name}</CardDescription>
                    </div>
                    <AlertDialog>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                           <DropdownMenuItem asChild>
                                <Link href={`/dashboard/builds/create?buildId=${build.id}`} className="cursor-pointer">
                                    <Edit className="mr-2 h-4 w-4" /> Edit
                                </Link>
                           </DropdownMenuItem>
                          <AlertDialogTrigger asChild>
                            <DropdownMenuItem className="text-destructive focus:text-destructive cursor-pointer">
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          </AlertDialogTrigger>
                        </DropdownMenuContent>
                      </DropdownMenu>

                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete your build "{build.name}".
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => deleteBuild(build.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="relative aspect-video rounded-md overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={character.name}
                      fill
                      className="object-cover object-top"
                      data-ai-hint={image.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                   <p className="text-xs text-muted-foreground mt-2">
                    Created on {new Date(build.createdAt).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-24 border-2 border-dashed border-muted rounded-lg">
          <h3 className="text-xl font-semibold">No Builds Yet</h3>
          <p className="text-muted-foreground mt-2">
            Start creating your first character build.
          </p>
          <Button asChild className="mt-4">
            <Link href="/dashboard/builds/create">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Build
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
