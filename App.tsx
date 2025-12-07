import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native';



export default function App() {
 
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [shouldScan, setShouldScan] = useState(false); // control scanning
  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const handleScanPress = () => {
    setShouldScan(true); // enable scanning on next barcode
  };
const handleBarcodeScanned = (result: { data: string; type: string }) => {
    if (shouldScan) {
      setScannedData(`${result.data} (${result.type})`);
      setShouldScan(false); // disable scanning until next button press
    }
  };



  return (
    <View style={styles.container}>
      <CameraView style={styles.camera}  barcodeScannerSettings={{
    barcodeTypes: [
      'qr',      // QR codes
      'ean13',   // EAN-13 barcodes
      'ean8',    // EAN-8 barcodes
      'upc_a',   // optional, UPC-A barcodes
      'upc_e'    // optional, UPC-E barcodes
    ],
  }}
    onBarcodeScanned={handleBarcodeScanned}
   
   />
         
       {/* Display scanned barcode */}
      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>
          {scannedData ? `Barcode: ${scannedData}` : 'Press "Scan Barcode" to scan'}
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
       
        <TouchableOpacity style={styles.button} onPress={handleScanPress}>
          <Text style={styles.text}>Scan Barcode</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
   container: { flex: 1, justifyContent: 'center' },
  message: { textAlign: 'center', paddingBottom: 10 },
  camera: { flex: 1 },
  resultContainer: {
    position: 'absolute',
    top: 60,
    width: '100%',
    alignItems: 'center',
  },
  resultText: { fontSize: 20, fontWeight: 'bold', color: 'yellow' },
  buttonContainer: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    width: '100%',
    paddingHorizontal: 64,
  },
  button: { flex: 1, alignItems: 'center', backgroundColor:'blue', borderRadius:5 },
  text: { fontSize: 24, fontWeight: 'bold', color: 'white' },
});