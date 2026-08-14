
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';


const STORAGE_KEY = '@cinelist:filmes';

export default function App() {
  const [filme, setFilme] = useState('');
  const [filmes, setFilmes] = useState<string[]>([]);

  useEffect(() => {
    carregarFilmes();

  }, []);

  async function salvarFilmes(novosFilmes: string[]) {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(novosFilmes)
      );
    } catch (error) {
      console.log('Erro ao salvar filmes:', error);
    }
  }

  async function carregarFilmes() {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);

      if (stored) {
        setFilmes(JSON.parse(stored));
      }
    } catch (error) {
      console.log('Erro ao carregar filmes:', error);
    }
  }

  async function adicionarFilme() {
    if (filme.trim().length > 0) {
      const novosFilmes = [...filmes, filme];

      setFilmes(novosFilmes);

      await salvarFilmes(novosFilmes);

      setFilme('');
    }
  }
  async function removerFilme(index: number) {
  try {
    const novosFilmes = filmes.filter((_, i) => i !== index);

    setFilmes(novosFilmes);

    await salvarFilmes(novosFilmes);
  } catch (error) {
    console.log('Erro ao remover filme:', error);
  }
}


  async function limparLista() {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setFilmes([]);
    } catch (error) {
      console.log('Erro ao limpar lista:', error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Filmes</Text>

      <TextInput
        style={styles.entrada}
        placeholder="Digite o nome do filme ou série"
        value={filme}
        onChangeText={setFilme}
      />

      <Pressable style={styles.botao} onPress={adicionarFilme}>
        <Text style={styles.textoBotao}>Adicionar</Text>
      </Pressable>

      <FlatList
        data={filmes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
  <View style={styles.filme}>
    <Text>{item}</Text>

    <Pressable onPress={() => removerFilme(index)}>
      <Ionicons name="trash-outline" size={22} color="#d00" />
    </Pressable>
  </View>
)}

        
      />

      <Pressable style={styles.botao} onPress={limparLista}>
  <Ionicons name="trash-outline" size={20} color="#fff" />
  <Text style={styles.textoBotao}>Limpar Lista</Text>
</Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  entrada: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },

  filme: {
  padding: 15,
  borderWidth: 1,
  borderColor: '#ddd',
  marginBottom: 10,
  borderRadius: 5,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
},


  botao: {
  backgroundColor: '#333',
  padding: 15,
  borderRadius: 5,
  alignItems: 'center',
  marginBottom: 15,
  flexDirection: 'row',
  justifyContent: 'center',
  gap: 8,
},

  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
});