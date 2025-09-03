
'use client';
import { useAllAlunos } from '@/api/alunos/useAlunoAll';
import { useNewMark } from '@/api/alunos/useNewMark';
import { useTurmas } from '@/api/alunos/useTurma';
import { SelectTurma } from '@/components/selectTurmas';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Command, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useAlert } from '@/hooks/useAlerts';
import { cn } from '@/lib/utils';
import { Aluno } from '@/types/model/alunos';
import { ptBR } from 'date-fns/locale';
import { Check, ChevronsUpDown, Loader } from 'lucide-react';
import { useState } from 'react';
import 'react-datepicker/dist/react-datepicker.css';

export default function PresencasPage() {
  const [alunoId, setAlunoId] = useState<string>('');
  const [turmaId, setTurmaId] = useState<string>('');
  const [data, setData] = useState<Date>(new Date());

  const [searchTerm, setSearchTerm] = useState('');
  const alert = useAlert();

  const {data: getAll } = useAllAlunos();

  const [open, setOpen] = useState(false)
  const [value, setValue] = useState("")

  const listAlunos = getAll?.data?.map((aluno: Aluno) => ({
    value: aluno.nome,
    label: aluno.nome,
  }))

  const { mutate: markNew, isPending: isPendingMark } = useNewMark();

  const registrarPresenca = async () => {
    const dataSend = {
      idAluno: getAll?.data?.find(aluno => aluno.nome === alunoId)?.id,
      idTurma: turmaId,
      data: data.toISOString().split('T')[0],
      horario: turmasData?.data.find(turma => turma.id.toString() === turmaId)?.horario || ''
    }

    markNew(dataSend, {
      onSuccess: () => {
        alert.show('success', 'Presença registrada com sucesso!');
      },
      onError: () => {
        alert.show('error','Erro ao tentar registrar a presença, tente novamente.');
      },
    })
  };

  const {data: turmasData } = useTurmas();

  console.log(turmasData?.data)

  return (
    <div className="p-6 flex flex-col justify-center items-center">
      <h2 className="text-xl font-bold mb-4">Registrar Presença</h2>
      <div className='flex items-center gap-4'>
        <div className='flex flex-col h-full content-normal'>
          <div className="flex flex-col gap-8 h-full">
            <Popover open={open} onOpenChange={setOpen} >
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  aria-expanded={open}
                  className="w-[200px] justify-between"
                >
                  {value
                    ? listAlunos?.find((aluno) => aluno.value === value)?.label
                    : "Selecione um aluno..."}
                  <ChevronsUpDown className="opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[200px] p-0">
                <Command>
                  <CommandInput 
                    placeholder="Buscar aluno..." 
                    className="h-9" 
                    value={searchTerm} 
                    onValueChange={(value) => setSearchTerm(value)}
                  />
                  <CommandList>
                    {/* <CommandEmpty>Nenhum Aluno.</CommandEmpty> */}
                    <CommandGroup>
                      {listAlunos
                        ?.filter((aluno) => {
                          const termo = searchTerm.toLowerCase()
                          return (
                            aluno.label.toLowerCase().includes(termo) ||
                            aluno.value.toString().includes(termo)
                          )
                        }).map((aluno) => (
                        <CommandItem
                          key={aluno.value}
                          value={aluno.value}
                          onSelect={(currentValue) => {
                            setValue(currentValue === value ? "" : currentValue)
                            setOpen(false)
                            setAlunoId(currentValue)
                          }}
                        >
                          {aluno.label}
                          <Check
                            className={cn(
                              "ml-auto",
                              value === aluno.value ? "opacity-100" : "opacity-0"
                            )}
                          />
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
            {!turmasData ? (
                <Button
                  disabled
                  className="bg-zinc-900 border-zinc-800 p-2 text-zinc-50 [&:hover]:bg-zinc-700 flex items-center justify-between"
                >
                  Carregando Turmas...
                </Button>
              ) : (
                <SelectTurma turmas={turmasData?.data || []} onChange={value => setTurmaId(value)} />
              )}
          </div>
        </div>
        <div className="flex flex-col gap-4">    
          <div className="[&_[data-selected-single=true]]:!bg-newyellow [&_[data-selected-single=true]]:!text-black">
            <Calendar
              mode="single"
              selected={data}
              onSelect={setData}
              className="rounded-lg border shadow p-3"
              captionLayout="dropdown"
              locale={ptBR}
              classNames={{
                caption: "flex justify-center pt-1 relative items-center mb-4",
                caption_dropdowns: "flex justify-center gap-2",
                dropdown_month: "px-3 py-1 text-sm font-medium border rounded-md bg-white",
                dropdown_year: "px-3 py-1 text-sm font-medium border rounded-md bg-white",
              }}
              required
            />
          </div>

        </div>
      </div>
      <button className={`p-2 rounded-md bg-newyellow text-black font-medium text-sm [&:hover]:bg-newyellow-hover [&:hover]:text-white [&:focus]:!bg-newyellow-focus [&:focus]:text-black cursor-pointer ${(isPendingMark) && 'cursor-not-allowed opacity-75'} mt-5`} onClick={() => registrarPresenca()}>
        {isPendingMark && (
          <Loader className="w-4 h-4 animate-spin" />
        )}
        {!isPendingMark && (
          <>
            Registrar
          </>
        )}
      </button>
    </div>
  );
}
