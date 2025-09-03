
'use client';
import { useTurmaNew } from '@/api/alunos/useNewTurma';
import { useAlert } from '@/hooks/useAlerts';
import { Loader } from 'lucide-react';
import { useState } from 'react';

export default function TurmasPage() {
  const [nome, setNome] = useState('');
  const [horario, setHorario] = useState('');
  const alert = useAlert();  

  const { mutate: TurmaNew, isPending: isPendingNew } = useTurmaNew();

  const sendInfoTurma = async () => {
  const data = {
    nome,
    horario
  }
    TurmaNew(data, {
      onSuccess: async (response) => {
        if (response) {
          alert.show('success', 'Turma criada com sucesso!');
          setNome("");
          setHorario("");
        } else {
          alert.show('error', 'Erro ao criar Turma!');
        }
      },
      onError: async () => {
        alert.show('error', 'Erro ao criar Turma!');
      }
    });
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Cadastro de Turma</h1>
      <input
        className="border p-2 w-full mb-4"
        placeholder="Nome da turma"
        value={nome}
        onChange={e => setNome(e.target.value)}
      />
      <input
        className="border p-2 w-full mb-4"
        placeholder="Horário (ex: 07:00)"
        value={horario}
        onChange={e => setHorario(e.target.value)}
      />
      <button onClick={sendInfoTurma} className="p-2 rounded-md bg-newyellow text-black font-medium text-sm [&:hover]:bg-newyellow-hover [&:hover]:text-white [&:focus]:!bg-newyellow-focus [&:focus]:text-black">
        {(isPendingNew) && (
          <Loader className='animate-spin w-4 h-4'/>
        )}
        {!(isPendingNew) && (
          <>
            Cadastrar
          </>
        )}
      </button>
    </div>
  );
}
