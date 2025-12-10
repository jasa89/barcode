import { useCameraPermissions } from 'expo-camera';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';
import Scanner from './components/Scanner';


export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState<string | null>(null);

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="Grant Permission" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      
    <Scanner scannedData={scannedData} onScan={(data) => setScannedData(data)} />
      
      </View>
    
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  message: { textAlign: 'center', paddingBottom: 10 },
  

  
});