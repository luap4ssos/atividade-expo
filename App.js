import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, Button, Modal, Pressable, ScrollView } from 'react-native';
import { useState } from 'react';
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import Checkbox from "expo-checkbox";
import data from '@emoji-mart/data';

export default function App() {
  const [texto, setTexto] = useState('');
  const [isChecked, setChecked] = useState(false);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [tarefa, setTarefa] = useState('');
  const [categoria, setCategoria] = useState('');
  const [emoji, setEmoji] = useState('');
  const [emojiPickerVisivel, setEmojiPickerVisivel] = useState(false);
  const [tema, setTema] = useState('light');
  const emojiItems = data.categories[0].emojis
    .map(name => data.emojis[name]?.skins?.[0]?.native)
    .filter(Boolean);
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
  const isDark = tema === 'dark';
  const themeStyles = {
    container: {
      backgroundColor: isDark ? '#121212' : '#fcfcfc',
    },
    todolist: {
      backgroundColor: isDark ? '#1e1e1e' : '#dbdbd9',
    },
    title: {
      color: isDark ? '#fff' : '#111',
    },
    data: {
      color: isDark ? '#ccc' : '#000',
    },
    contagem: {
      color: isDark ? '#bbb' : '#666',
    },
    section: {
      color: isDark ? '#f5f5f5' : '#000',
    },
    tarefaTexto: {
      color: isDark ? '#fff' : '#111',
    },
    tarefaConcluida: {
      color: isDark ? '#aaa' : '#888',
    },
    tarefaSubtext: {
      color: isDark ? '#999' : '#777',
    },
    modalContent: {
      backgroundColor: isDark ? '#232323' : '#fff',
    },
    modalTitle: {
      color: isDark ? '#fff' : '#000',
    },
    modalInput: {
      backgroundColor: isDark ? '#2b2b2b' : '#fff',
      color: isDark ? '#f5f5f5' : '#000',
      borderColor: isDark ? '#444' : '#ddd',
    },
    emojiField: {
      backgroundColor: isDark ? '#2b2b2b' : '#fff',
      borderColor: isDark ? '#444' : '#ddd',
    },
    emojiPlaceholder: {
      color: isDark ? '#999' : '#999',
    },
    closeText: {
      color: isDark ? '#9ab4ff' : '#515CC6',
    },
    themeSwitch: {
      position: 'absolute',
      top: 40,
      right: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 24,
      borderWidth: 1,
      borderColor: isDark ? '#444' : '#d1d1d1',
      backgroundColor: isDark ? '#222' : '#f5f5f5',
      zIndex: 10,
    },
    taskItem: {
      borderColor: isDark ? '#333' : 'transparent',
    },
  };

  return (
    <View style={[styles.container, themeStyles.container]}>
      <Text style={[styles.titulo, themeStyles.title]}>To-do List</Text>
      <Text style={[styles.data, themeStyles.data]}>{dataFormatada}</Text>
      <Text style={[styles.contagem, themeStyles.contagem]}>{incompletas.length} incompletas, {realizadas.length} realizadas</Text>
      <TouchableOpacity
        style={[styles.themeSwitch, themeStyles.themeSwitch]}
        onPress={() => setTema(isDark ? 'light' : 'dark')}
      >
        <MaterialCommunityIcons
          name={isDark ? 'toggle-switch-outline' : 'toggle-switch-off-outline'}
          size={32}
          color={isDark ? '#90caf9' : '#333'}
        />
      </TouchableOpacity>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={[styles.todolist, themeStyles.todolist]}>
        <Text style={[styles.secao, themeStyles.section]}>Incompletas</Text>
        {incompletas.map((item) => (
          <View key={item.id} style={[styles.tarefaItem, themeStyles.taskItem]}>
            <Checkbox
              style={styles.checkbox}
              value={item.concluida}
              onValueChange={() => {
                setTarefas(tarefas.map(t => t.id === item.id ? { ...t, concluida: !t.concluida } : t));
              }}
              color={item.concluida ? '#4630EB' : undefined}
            />
            <View style={styles.tarefaContent}>
              <Text style={[styles.tarefaTexto, themeStyles.tarefaTexto]}>{item.titulo}</Text>
              <Text style={[styles.tarefaSubtext, themeStyles.tarefaSubtext]}>{item.emoji ? item.emoji + ' ' : ''}{item.categoria}</Text>
            </View>
          </View>
        ))}

        <Text style={[styles.secao, themeStyles.section]}>Realizadas</Text>
        {realizadas.map((item) => (
          <View key={item.id} style={[styles.tarefaItem, themeStyles.taskItem]}>
            <Checkbox
              style={styles.checkbox}
              value={item.concluida}
              onValueChange={() => {
                setTarefas(tarefas.map(t => t.id === item.id ? { ...t, concluida: !t.concluida } : t));
              }}
              color={item.concluida ? '#4630EB' : undefined}
            />
            <View style={styles.tarefaContent}>
              <Text style={[styles.tarefaConcluida, themeStyles.tarefaConcluida]}>{item.titulo}</Text>
              <Text style={[styles.tarefaSubtext, themeStyles.tarefaSubtext]}>{item.emoji ? item.emoji + ' ' : ''}{item.categoria}</Text>
            </View>
          </View>
        ))}
      </View>
      <Pressable style={styles.pressicon} onPress={() => setModalVisivel(true)}>
        <MaterialIcons name="add" size={38} color="#fff" />
      </Pressable>
      <Modal visible={modalVisivel} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, themeStyles.modalContent]}>
            <Text style={[styles.modalTitle, themeStyles.modalTitle]}>Nova tarefa</Text>
            <TextInput
              style={[styles.modalInput, themeStyles.modalInput]}
              placeholder="Tarefa"
              placeholderTextColor={isDark ? '#888' : '#999'}
              value={tarefa}
              onChangeText={setTarefa}
            />
            <TextInput
              style={[styles.modalInput, themeStyles.modalInput]}
              placeholder="Categoria"
              placeholderTextColor={isDark ? '#888' : '#999'}
              value={categoria}
              onChangeText={setCategoria}
            />
            <Text style={styles.modalLabel}>Emoji</Text>
            <TouchableOpacity
              style={[styles.emojiField, themeStyles.emojiField]}
              onPress={() => setEmojiPickerVisivel(!emojiPickerVisivel)}
              activeOpacity={0.7}
            >
              <Text style={emoji ? styles.emojiText : [styles.emojiPlaceholder, themeStyles.emojiPlaceholder]}>
                {emoji || 'Selecione um emoji'}
              </Text>
              <MaterialIcons name={emojiPickerVisivel ? 'expand-less' : 'expand-more'} size={24} color="#666" />
            </TouchableOpacity>
            {emojiPickerVisivel && (
              <View style={styles.emojiPicker}>
                <ScrollView contentContainerStyle={styles.emojiGrid}>
                  {emojiItems.map((itemEmoji, index) => (
                    <TouchableOpacity
                      key={String(index)}
                      style={styles.emojiButton}
                      onPress={() => {
                        setEmoji(itemEmoji);
                        setEmojiPickerVisivel(false);
                      }}
                    >
                      <Text style={styles.emojiItem}>{itemEmoji}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
            <Button title="Criar Tarefa" onPress={adicionarTarefa} />
            <TouchableOpacity onPress={() => setModalVisivel(false)} style={styles.closeButton}>
              <Text style={[styles.closeText, themeStyles.closeText]}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fcfcfc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  data: {
    fontSize: 18,
    marginBottom: 5,
  },
  contagem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  todolist: {
    width: "90%",
    height: "80%",
    backgroundColor: "#dbdbd9",
    borderRadius: 13,
  },
  input: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    borderColor: '#ebe9e9',
    borderWidth: 4
  },
  pressicon: {
    position: "absolute",
    top: "88%",
    left: "80%",
    alignItems: "center",
    justifyContent: "center",
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#515CC6",
    borderColor: '#5b5858',
  },
  tarefaItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 5,
  },
  tarefaContent: {
    flex: 1,
    marginLeft: 10,
  },
  tarefaTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
  },
  tarefaConcluida: {
    fontSize: 16,
    fontWeight: '700',
    color: '#888',
    textDecorationLine: 'line-through',
  },
  tarefaSubtext: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
  tarefaCategoria: {
    fontSize: 12,
    color: '#666',
    marginRight: 10,
  },
  modalLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  emojiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  emojiPreview: {
    fontSize: 18,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f4f4f4',
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  emojiPicker: {
    width: '100%',
    maxHeight: 280,
    marginBottom: 10,
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  emojiButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    marginBottom: 8,
    marginRight: 8,
  },
  emojiItem: {
    fontSize: 20,
  },
  secao: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    marginLeft: 10,
  },
  checkbox: {
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalContent: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  themeSwitch: {
    position: 'absolute',
    top: 40,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 24,
    borderWidth: 1,
    zIndex: 10,
  },
  emojiField: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
  },
  emojiText: {
    fontSize: 18,
  },
  emojiPlaceholder: {
    fontSize: 16,
    color: '#999',
  },
  closeButton: {
    marginTop: 10,
    alignItems: 'center',
  },
  closeText: {
    color: '#515CC6',
    fontWeight: 'bold',
  },
});


