"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { characters, equipment } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/images";
import type { Character, Equipment, SavedBuild, Stat, StatBonus } from "@/lib/types";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Shield, Heart, Swords, Zap, Star, Atom, Hammer } from "lucide-react";

interface BuildCreatorProps {
  initialCharacterSlug?: string;
  buildIdToEdit?: string;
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

const wEngines = equipment.filter(e => e.type === "W-Engine");
const diskDrives = equipment.filter(e => e.type === "Disk Drive");

export function BuildCreator({ initialCharacterSlug, buildIdToEdit }: BuildCreatorProps) {
  const [selectedChar, setSelectedChar] = useState<Character | null>(
    characters.find(c => c.slug === initialCharacterSlug) || null
  );
  const [buildName, setBuildName] = useState("");
  const [wEngineId, setWEngineId] = useState<string | null>(null);
  const [diskDriveIds, setDiskDriveIds] = useState<(string | null)[]>(Array(6).fill(null));

  const [builds, setBuilds] = useLocalStorage<SavedBuild[]>("saved-builds", []);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (buildIdToEdit) {
      const buildToEdit = builds.find(b => b.id === buildIdToEdit);
      if (buildToEdit) {
        const char = characters.find(c => c.id === buildToEdit.characterId);
        setSelectedChar(char || null);
        setBuildName(buildToEdit.name);
        setWEngineId(buildToEdit.wEngineId);
        setDiskDriveIds(buildToEdit.diskDriveIds);
      }
    } else if (initialCharacterSlug) {
      const char = characters.find(c => c.slug === initialCharacterSlug);
      setSelectedChar(char);
    }
  }, [buildIdToEdit, initialCharacterSlug, builds]);

  const finalStats = useMemo(() => {
    if (!selectedChar) return null;

    const base = { ...selectedChar.baseStats };
    const bonuses: StatBonus[] = [];

    const engine = wEngines.find(e => e.id === wEngineId);
    if (engine) bonuses.push(...engine.bonuses);

    diskDriveIds.forEach(id => {
      const disk = diskDrives.find(d => d.id === id);
      if (disk) bonuses.push(...disk.bonuses);
    });

    const final = { ...base };
    
    // Apply flat bonuses first
    bonuses.filter(b => !b.isPercentage).forEach(bonus => {
        final[bonus.stat] += bonus.value;
    });

    // Apply percentage bonuses
    bonuses.filter(b => b.isPercentage).forEach(bonus => {
        final[bonus.stat] += base[bonus.stat] * (bonus.value / 100);
    });
    
    // Round to reasonable numbers
    for (const stat in final) {
        const key = stat as Stat;
        if (key === 'CRIT Rate' || key === 'CRIT DMG') {
            final[key] = Math.round(final[key] * 10) / 10;
        } else {
            final[key] = Math.round(final[key]);
        }
    }

    return final;
  }, [selectedChar, wEngineId, diskDriveIds]);
  
  const handleSaveBuild = () => {
    if (!selectedChar) {
      toast({ title: "Error", description: "Please select a character.", variant: "destructive" });
      return;
    }
    if (!buildName.trim()) {
      toast({ title: "Error", description: "Please enter a build name.", variant: "destructive" });
      return;
    }

    if (buildIdToEdit) {
      // Update existing build
      const updatedBuilds = builds.map(b => 
        b.id === buildIdToEdit 
          ? { ...b, name: buildName, characterId: selectedChar.id, wEngineId, diskDriveIds }
          : b
      );
      setBuilds(updatedBuilds);
      toast({ title: "Success", description: `Build "${buildName}" updated.` });
    } else {
      // Create new build
      const newBuild: SavedBuild = {
        id: `build_${Date.now()}`,
        name: buildName,
        characterId: selectedChar.id,
        wEngineId,
        diskDriveIds,
        createdAt: new Date().toISOString(),
      };
      setBuilds([...builds, newBuild]);
      toast({ title: "Success", description: `Build "${buildName}" saved.` });
    }

    router.push("/dashboard/builds");
  };

  const handleCharSelect = (charId: string) => {
    setSelectedChar(characters.find(c => c.id === charId) || null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Character & Stats</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Select onValueChange={handleCharSelect} value={selectedChar?.id}>
            <SelectTrigger><SelectValue placeholder="Select a character" /></SelectTrigger>
            <SelectContent>
              {characters.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
          
          {selectedChar && (
            <>
              <div className="relative aspect-[3/4] rounded-md overflow-hidden mt-4">
                <Image src={getPlaceholderImage(selectedChar.imageId).imageUrl} alt={selectedChar.name} fill className="object-cover" />
              </div>
              <div className="space-y-3 pt-4">
                <h4 className="font-semibold text-lg">Final Stats</h4>
                {finalStats && (
                  <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                    {Object.entries(finalStats).map(([stat, value]) => (
                      <div key={stat} className="flex items-center gap-2">
                        <div className="p-1.5 bg-muted rounded-md neon-orange">{statIcons[stat as Stat]}</div>
                        <div>
                          <p className="text-sm text-muted-foreground">{stat}</p>
                          <p className="font-semibold">{value.toLocaleString()}{stat === 'CRIT Rate' || stat === 'CRIT DMG' ? '%' : ''}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>
      
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Equipment & Build Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <label className="font-semibold" htmlFor="build-name">Build Name</label>
            <Input id="build-name" value={buildName} onChange={(e) => setBuildName(e.target.value)} placeholder="e.g., Ultimate DPS Anby" className="mt-2" />
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">W-Engine</h4>
            <EquipmentSelect items={wEngines} value={wEngineId} onValueChange={setWEngineId} placeholder="Select W-Engine" />
          </div>

          <div>
            <h4 className="font-semibold mb-2">Disk Drives</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {diskDriveIds.map((id, index) => (
                <EquipmentSelect key={index} items={diskDrives} value={id} onValueChange={(val) => {
                  const newIds = [...diskDriveIds];
                  newIds[index] = val;
                  setDiskDriveIds(newIds);
                }} placeholder={`Disk ${index + 1}`} />
              ))}
            </div>
          </div>
          
          <Button onClick={handleSaveBuild} className="w-full md:w-auto" disabled={!selectedChar || !buildName.trim()}>
            {buildIdToEdit ? 'Update Build' : 'Save Build'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function EquipmentSelect({ items, value, onValueChange, placeholder }: { items: Equipment[], value: string | null, onValueChange: (val: string | null) => void, placeholder: string }) {
  return (
    <Select onValueChange={(v) => onValueChange(v === 'none' ? null : v)} value={value || 'none'}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="none">None</SelectItem>
        {items.map(item => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
