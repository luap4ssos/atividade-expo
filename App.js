import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, Modal, Pressable, ScrollView, KeyboardAvoidingView, LogBox } from 'react-native';
import { useState } from 'react';
import { MaterialIcons } from "@expo/vector-icons";
import Checkbox from "expo-checkbox";
import EmojiPicker from 'react-native-emoji-chooser';

export default function App() {
  LogBox.ignoreLogs([]);

  const [modalVisivel, setModalVisivel] = useState(false);
  const [tarefa, setTarefa] = useState('');
  const [categoria, setCategoria] = useState('');
  const [emoji, setEmoji] = useState('');
  const [emojiPickerVisivel, setEmojiPickerVisivel] = useState(false);

  const [tarefas, setTarefas] = useState([]);

  function adicionarTarefa() {
    if (tarefa.trim() === '') {
      Alert.alert('Digite uma tarefa');
      return;
    }

    const novaTarefa = {
      id: Date.now().toString(),
      titulo: tarefa,
      categoria: categoria || 'Sem categoria',
      emoji: emoji || '',
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);

    setTarefa('');
    setCategoria('');
    setEmoji('');
    setEmojiPickerVisivel(false);
    setModalVisivel(false);
  }

  const now = new Date();
  const utcMinus3 = new Date(now.getTime() - (3 * 60 * 60 * 1000));
  const dia = utcMinus3.getDate();
  const mes = utcMinus3.toLocaleString('pt-BR', { month: 'long' });
  const ano = utcMinus3.getFullYear();
  const dataFormatada = `${dia} de ${mes.charAt(0).toUpperCase() + mes.slice(1)}, ${ano}`;

  const incompletas = tarefas.filter(t => !t.concluida);
  const realizadas = tarefas.filter(t => t.concluida);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <Text style={styles.titulo}>To-do List</Text>
        <Text style={styles.data}>{dataFormatada}</Text>
        <Text style={styles.contagem}>{incompletas.length} incompletas, {realizadas.length} realizadas</Text>
      </View>

      <ScrollView contentContainerStyle={styles.taskList} style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        <View style={styles.todolist}>
          <Text style={styles.secao}>Incompletas</Text>
          {incompletas.map((item) => (
            <View key={item.id} style={styles.tarefaCard}>
              <Checkbox
                style={styles.checkbox}
                value={item.concluida}
                onValueChange={() => {
                  setTarefas(tarefas.map(t => t.id === item.id ? { ...t, concluida: !t.concluida } : t));
                }}
                color={item.concluida ? '#7158e2' : undefined}
              />
              <View style={styles.tarefaContent}>
                <Text style={styles.tarefaTexto}>{item.titulo}</Text>
                <Text style={styles.tarefaSubtext}>{item.emoji ? `${item.emoji} ` : ''}{item.categoria}</Text>
              </View>
            </View>
          ))}

          <Text style={[styles.secao, styles.realizedSection]}>Realizadas</Text>
          {realizadas.map((item) => (
            <View key={item.id} style={styles.tarefaCard}>
              <Checkbox
                style={styles.checkbox}
                value={item.concluida}
                onValueChange={() => {
                  setTarefas(tarefas.map(t => t.id === item.id ? { ...t, concluida: !t.concluida } : t));
                }}
                color={item.concluida ? '#7158e2' : undefined}
              />
              <View style={styles.tarefaContent}>
                <Text style={styles.tarefaConcluida}>{item.titulo}</Text>
                <Text style={styles.tarefaSubtext}>{item.emoji ? `${item.emoji} ` : ''}{item.categoria}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <Pressable style={styles.pressicon} onPress={() => setModalVisivel(true)}>
        <MaterialIcons name="add" size={34} color="#fff" />
      </Pressable>

      <Modal visible={modalVisivel} animationType="slide" transparent={true}>
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisivel(false)}>
          <KeyboardAvoidingView behavior="padding" style={styles.keyboardAvoidingView}>
            <Pressable style={styles.modalContent} onPress={() => {}}>
              <Text style={styles.modalTitle}>Nova tarefa</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Tarefa"
                placeholderTextColor="#999"
                value={tarefa}
                onChangeText={setTarefa}
              />
              <TextInput
                style={styles.modalInput}
                placeholder="Categoria"
                placeholderTextColor="#999"
                value={categoria}
                onChangeText={setCategoria}
              />
              <Text style={styles.modalLabel}>Emoji</Text>
              <TouchableOpacity
                style={styles.emojiField}
                onPress={() => setEmojiPickerVisivel(!emojiPickerVisivel)}
                activeOpacity={0.7}
              >
                <Text style={emoji ? styles.emojiText : styles.emojiPlaceholder}>
                  {emoji || 'Selecione um emoji'}
                </Text>
                <MaterialIcons name={emojiPickerVisivel ? 'expand-less' : 'expand-more'} size={24} color="#666" />
              </TouchableOpacity>
              {emojiPickerVisivel && (
                <View style={styles.emojiPicker}>
                  <EmojiPicker
                    onSelect={(selectedEmoji) => {
                      setEmoji(selectedEmoji);
                      setEmojiPickerVisivel(false);
                    }}
                  />
                </View>
              )}
              <TouchableOpacity style={styles.buttonCreate} onPress={adicionarTarefa}>
                <Text style={styles.buttonCreateText}>Criar</Text>
              </TouchableOpacity>
            </Pressable>
          </KeyboardAvoidingView>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F2F8',
    paddingTop: 50,
  },
  header: {
    width: '100%',
    paddingHorizontal: 24,
    paddingBottom: 24,
    marginBottom: 8,
  },
  titulo: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1B1B1F',
    marginBottom: 6,
  },
  data: {
    fontSize: 18,
    color: '#575761',
    marginBottom: 4,
  },
  contagem: {
    fontSize: 14,
    color: '#000000',
  },
  scrollArea: {
    flex: 1,
    width: '100%',
  },
  taskList: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  todolist: {
    width: '100%',
  },
  secao: {
    fontSize: 16,
    fontWeight: '800',
    color: '#343245',
    marginTop: 10,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#343245',
    marginTop: 10,
    marginBottom: 12,
  },
  tarefaCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  tarefaContent: {
    flex: 1,
    marginLeft: 14,
  },
  tarefaTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B1B1F',
    marginBottom: 6,
  },
  tarefaConcluida: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B0B0B8',
    textDecorationLine: 'line-through',
    marginBottom: 6,
  },
  tarefaSubtext: {
    fontSize: 13,
    color: '#8E8E93',
  },
  checkbox: {
    marginTop: 4,
  },
  pressicon: {
    position: 'absolute',
    bottom: 28,
    right: 28,
    alignItems: 'center',
    justifyContent: 'center',
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#6D28D9',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'flex-end',
    alignItems: 'stretch',
  },
  keyboardAvoidingView: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 18,
    color: '#1B1B1F',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    backgroundColor: '#F8F8FA',
    color: '#1B1B1F',
  },
  modalLabel: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1B1B1F',
  },
  emojiPicker: {
    width: '100%',
    height: 260,
    marginBottom: 14,
  },
  emojiField: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F8FA',
  },
  emojiText: {
    fontSize: 18,
  },
  emojiPlaceholder: {
    fontSize: 16,
    color: '#9A9A9A',
  },
  buttonCreate: {
    marginTop: 8,
    backgroundColor: '#6D28D9',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonCreateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  realizedSection: {
    marginTop: 20,
  },
});


