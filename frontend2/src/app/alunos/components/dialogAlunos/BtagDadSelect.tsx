'use client';

import { useState } from 'react';

import { Separator } from '@radix-ui/react-separator';
import { CommandInput } from 'cmdk';
import { ChevronDown } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Command, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useUserStore } from '@/stories/useUser';
import { Client } from '@/types/models/Client';

interface BtagDadSelectProps {
  selectedBtagDad: string[];
  setSelectedBtagDad: (btagDads: string[]) => void;
  dataBtagDad: Client[];
  isLoadingBtagDad: boolean;
}

export function BtagDadSelected({
  selectedBtagDad,
  setSelectedBtagDad,
  dataBtagDad,
  isLoadingBtagDad,
}: BtagDadSelectProps) {
  const userPermissions = useUserStore((state) => state.getPermissionsAndScreens);
  const { permissions } = userPermissions();
  const [openBtagDad, setOpenBtagDad] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  if (isLoadingBtagDad || !dataBtagDad) {
    return (
      <Button
        disabled
        className="bg-zinc-900 border-zinc-800 p-2 text-zinc-50 [&:hover]:bg-zinc-700 flex items-center justify-between"
      >
        Carregando btags pai...
      </Button>
    );
  }

  const handleBtagDadToggle = (btagDadId: string) => {
    setSelectedBtagDad(selectedBtagDad.includes(btagDadId) ? [] : [btagDadId]);
  };

  const btagDads = dataBtagDad.map((btagDad) => ({
    id: btagDad.id.toString(),
    name: btagDad.name,
  }));

  return (
    <Popover open={openBtagDad} onOpenChange={setOpenBtagDad}>
      <PopoverTrigger asChild>
        <Button
          className={`bg-zinc-900 py-2 px-3 text-zinc-50 [&:hover]:bg-zinc-700 flex items-center justify-between border border-input ${openBtagDad && 'border-betMain border'}`}
        >
          <>
            {selectedBtagDad.length > 0
              ? btagDads
                  .filter((btag) => selectedBtagDad.includes(btag.id))
                  .map((btag) => `${btag.name} - ${btag.id}`)
              : 'Btag Pai'}

            <ChevronDown />
          </>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0" align="start">
        <Command>
          <CommandInput
            placeholder="Buscar btag pai..."
            value={searchTerm}
            onValueChange={(value) => setSearchTerm(value)}
            className="border border-input bg-zinc-900 p-2 focus-visible:outline-none"
          />
          <CommandList className="h-40 lg:h-[130px]">
            {btagDads
              .filter(
                (btag) =>
                  btag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  btag.id.toString().toLowerCase().includes(searchTerm.toLowerCase()),
              )
              .map((btag) => (
                <CommandItem key={btag.id}>
                  <label className="flex items-center gap-2">
                    <Checkbox
                      checked={selectedBtagDad.includes(btag.id)}
                      onCheckedChange={() => handleBtagDadToggle(btag.id)}
                      disabled={
                        !Array.isArray(permissions.administration) ||
                        !permissions.administration.includes('edit')
                      }
                    />
                    {btag.name} - {btag.id}
                  </label>
                </CommandItem>
              ))}
          </CommandList>
          <CommandList>
            {btagDads.length > 0 && (
              <>
                <Separator />
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedBtagDad([]);
                  }}
                  className="text-zinc-50 text-sm leading-5 cursor-pointer justify-center py-2 bg-transparent w-full [&:hover]:bg-transparent"
                >
                  Limpar filtros
                </Button>
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
