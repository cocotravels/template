import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Button,
  TouchableOpacity,
  TextInput,
  Switch,
  FlatList,
  StyleSheet,
  Alert,
  Animated,
  ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {

  // ================= STATE =================
  // Add/remove state depending on what feature you want

  const [name, setName] = useState('');
  const [gender, setGender] = useState('Male');

  // Toggle system (can reuse for theme, settings, etc.)
  const [isDark, setIsDark] = useState(false);

  // List / storage
  const [items, setItems] = useState([]);
  const [inputItem, setInputItem] = useState('');

  // Dynamic form
  const [answers, setAnswers] = useState({});


  // ================= ANIMATION =================
  // You can duplicate this pattern for more animations

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {

    // Entry animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true
    }).start();

    // Loop animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.2,
          duration: 500,
          useNativeDriver: true
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true
        })
      ])
    ).start();

    loadData();
    loadTheme();

  }, []);


  // ================= STORAGE =================
  // Reuse this pattern for any persistent data

  const saveData = async (data) => {
    await AsyncStorage.setItem('@items', JSON.stringify(data));
  };

  const loadData = async () => {
    const data = await AsyncStorage.getItem('@items');
    if (data) setItems(JSON.parse(data));
  };

  const toggleTheme = async () => {
    const newVal = !isDark;
    setIsDark(newVal);
    await AsyncStorage.setItem('@theme', JSON.stringify(newVal));
  };

  const loadTheme = async () => {
    const val = await AsyncStorage.getItem('@theme');
    if (val !== null) setIsDark(JSON.parse(val));
  };


  // ================= FUNCTIONS =================

  // Add item to list
  const addItem = () => {
    if (!inputItem) return;

    const newItems = [
      ...items,
      { id: Date.now().toString(), name: inputItem }
    ];

    setItems(newItems);
    saveData(newItems);
    setInputItem('');
  };

  // Delete item
  const deleteItem = (id) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    saveData(newItems);
  };

  // Form submit
  const submitForm = () => {
    Alert.alert(
      "Form Data",
      `Name: ${name}\nGender: ${gender}\nDark Mode: ${isDark}`
    );
  };


  // ================= DYNAMIC FORM =================
  // Modify this array to change UI automatically

  const questions = [
    { id: 1, type: 'text', label: 'Your Name' },
    { id: 2, type: 'switch', label: 'Subscribe?' }
  ];


  // ================= UI =================
  return (

    <ScrollView
      style={[
        styles.container,
        { backgroundColor: isDark ? '#000' : '#fff' }
      ]}
    >

      {/* HEADER */}
      <Animated.View style={{
        opacity: fadeAnim,
        transform: [{ scale: scaleAnim }]
      }}>
        <Text style={[
          styles.title,
          { color: isDark ? '#fff' : '#000' }
        ]}>
          Mega Custom App
        </Text>
      </Animated.View>


      {/* IMAGE + BUTTON */}
      <Image
        source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.image}
      />

      <Button title="Click Me" onPress={() => Alert.alert("Hello")} />

      <TouchableOpacity style={styles.customBtn} onPress={submitForm}>
        <Text style={{ color: '#fff' }}>Submit</Text>
      </TouchableOpacity>


      {/* INPUT */}
      <TextInput
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />


      {/* RADIO */}
      <Text style={{ color: isDark ? '#fff' : '#000' }}>Gender:</Text>

      {['Male', 'Female'].map(item => (
        <TouchableOpacity
          key={item}
          style={styles.radioContainer}
          onPress={() => setGender(item)}
        >
          <View style={styles.radioCircle}>
            {gender === item && <View style={styles.selectedRb} />}
          </View>
          <Text style={{ color: isDark ? '#fff' : '#000' }}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}


      {/* SWITCH */}
      <View style={styles.switchRow}>
        <Text style={{ color: isDark ? '#fff' : '#000' }}>
          Dark Mode
        </Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>


      {/* FLEXBOX */}
      <View style={styles.row}>
        <View style={[styles.box, { backgroundColor: 'red', flex: 1 }]} />
        <View style={[styles.box, { backgroundColor: 'blue', flex: 2 }]} />
        <View style={[styles.box, { backgroundColor: 'green', flex: 1 }]} />
      </View>


      {/* LIST + STORAGE */}
      <Text style={styles.subtitle}>List</Text>

      <TextInput
        placeholder="Add item"
        value={inputItem}
        onChangeText={setInputItem}
        style={styles.input}
      />

      <Button title="Add" onPress={addItem} />

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.listItem}
            onPress={() => deleteItem(item.id)}
          >
            <Text>{item.name}</Text>
            <Text style={{ color: 'red' }}>Delete</Text>
          </TouchableOpacity>
        )}
      />


      {/* DYNAMIC FORM */}
      <Text style={styles.subtitle}>Dynamic Form</Text>

      {questions.map(q => (
        <View key={q.id}>
          <Text>{q.label}</Text>

          {q.type === 'text' && (
            <TextInput
              style={styles.input}
              onChangeText={(val) =>
                setAnswers({ ...answers, [q.id]: val })
              }
            />
          )}

          {q.type === 'switch' && (
            <Switch
              onValueChange={(val) =>
                setAnswers({ ...answers, [q.id]: val })
              }
            />
          )}
        </View>
      ))}

    </ScrollView>
  );
}


// ================= STYLES =================

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },

  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },

  subtitle: { fontSize: 18, marginTop: 20 },

  image: { width: 100, height: 100, alignSelf: 'center' },

  customBtn: {
    backgroundColor: 'blue',
    padding: 10,
    marginVertical: 10,
    alignItems: 'center',
    borderRadius: 5
  },

  input: {
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    borderRadius: 5
  },

  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5
  },

  radioCircle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    marginRight: 10
  },

  selectedRb: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'black',
    alignSelf: 'center',
    marginTop: 3
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10
  },

  row: {
    flexDirection: 'row',
    marginVertical: 20
  },

  box: {
    height: 50
  },

  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    borderBottomWidth: 1
  }
});