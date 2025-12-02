import { BuildCreator } from "@/components/builds/build-creator";

export default function CreateBuildPage({ searchParams }: { searchParams: { character?: string, buildId?: string } }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Build Creator</h1>
        <p className="text-muted-foreground">
          Craft your perfect agent setup and save it for later.
        </p>
      </div>
      <BuildCreator
        initialCharacterSlug={searchParams.character}
        buildIdToEdit={searchParams.buildId}
      />
    </div>
  );
}
