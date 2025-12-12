import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { launchCameraAsync } from 'expo-image-picker';
export default function App() {
  const launchCamera = () => {
    launchCameraAsync();
  }
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={launchCamera}>
        <Text>Tap here to open camera</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
