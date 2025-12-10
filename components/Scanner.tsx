
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView } from 'expo-camera';

interface ScannerProps {
    onScan: (data: string) => void;
    scannedData: string | null;  
}

export default function Scanner({ onScan, scannedData }: ScannerProps) {
  const [shouldScan, setShouldScan] = useState(false);

  const handleBarcodeScanned = (result: { data: string; type: string }) => {
    if (!shouldScan) return;
    onScan(`${result.data} (${result.type})`);
    setShouldScan(false);
  };

     return (
   <View style={{ flex: 1 }}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'ean13', 'ean8', 'upc_a', 'upc_e'],
        }}
        onBarcodeScanned={handleBarcodeScanned}
      />


      <View style={styles.bottomBox}>
        <Text style={styles.resultText}>
          {scannedData ? scannedData : 'No barcode scanned yet'}
        </Text>

        <TouchableOpacity style={styles.scanButton} onPress={() => setShouldScan(true)}>
          <Text style={styles.scanText}>
            {scannedData ? "SCAN AGAIN" : "SCAN BARCODE"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  camera: { flex: 1 },
  bottomBox: {
    position: 'absolute',
    bottom: 60,
    left: 20,
    right: 20,
    backgroundColor: '#00000099',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  resultText: {
    color: '#ffff',
    fontSize: 18,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  scanButton: {
    backgroundColor: '#0099ff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  scanText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});