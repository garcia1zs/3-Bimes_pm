import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function App() {
  const [alunoSelecionado, setAlunoSelecionado] = useState(null);

  const alunos = [
    {
      id: '1',
      nome: 'Carlos Vinicius',
      curso: 'Desenvolvimento de Sistemas',
    },
    {
      id: '2',
      nome: 'Ana Beatriz',
      curso: 'Informática e Internet',
    },
    {
      id: '3',
      nome: 'João Pedro',
      curso: 'Desenvolvimento de Sistemas',
    },
    {
      id: '4',
      nome: 'Maria Eduarda',
      curso: 'Desenvolvimento de Sistemas',
    },
    {
      id: '5',
      nome: 'Lucas Gabriel',
      curso: 'Administração',
    },
    {
      id: '6',
      nome: 'Julia Santos',
      curso: 'Recursos Humanos',
    },
    {
      id: '7',
      nome: 'Henrique Santos',
      curso: 'Recursos Humanos',
    },
    {
      id: '8',
      nome: 'Matheus Almeida',
      curso: 'Administração',
    },
    {
      id: '9',
      nome: 'Kleber Pereira',
      curso: 'Recursos Humanos',
    },
    {
      id: '10',
      nome: 'Marcelo Silva',
      curso: 'Administração',
    },
    {
      id: '7',
      nome: 'Gabriel Soares',
      curso: 'Informática e Internet',
    },
  ];

  function selecionarAluno(aluno) {
    setAlunoSelecionado(aluno);
  }

  function renderAluno({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => selecionarAluno(item)}
      >
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.curso}>{item.curso}</Text>

        <View style={styles.botao}>
          <Text style={styles.textoBotao}>Selecionar</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Lista de Alunos</Text>
        <Text style={styles.subtitulo}>
          Aula do dia 28/08/26
        </Text>
      </View>

      <FlatList
        data={alunos}
        renderItem={renderAluno}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />

      {alunoSelecionado && (
        <View style={styles.selecionado}>
          <Text style={styles.tituloSelecionado}>
            Aluno selecionado:
          </Text>

          <Text style={styles.nomeSelecionado}>
            {alunoSelecionado.nome}
          </Text>

          <Text style={styles.cursoSelecionado}>
            {alunoSelecionado.curso}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },

  header: {
    backgroundColor: '#1d1491',
    padding: 25,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  titulo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },

  subtitulo: {
    color: '#e3f2fd',
    fontSize: 16,
    marginTop: 5,
  },

  lista: {
    padding: 15,
    paddingBottom: 120,
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    marginBottom: 12,
    borderRadius: 12,

    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  nome: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#222',
  },

  curso: {
    fontSize: 15,
    color: '#666',
    marginTop: 5,
    marginBottom: 12,
  },

  botao: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },

  selecionado: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,

    backgroundColor: '#3301a7',
    padding: 18,

    borderTopWidth: 1,
    borderTopColor: '#ddd',

    elevation: 10,
  },

  tituloSelecionado: {
    fontSize: 14,
    color: '#d3d3d3',
  },

  nomeSelecionado: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 3,
  },

  cursoSelecionado: {
    fontSize: 14,
    color: '#e2dbdb',
    marginTop: 2,
  },
});
