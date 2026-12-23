import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Modal, SafeAreaView,
} from 'react-native';

export default function ConfirmModal({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel', isDanger = false }) {
  if (!isOpen) return null;

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
      hardwareAccelerated
    >
      <SafeAreaView style={styles.backdrop} onClick={onCancel}>
        <View style={styles.card} onClick={(e) => e.stopPropagation()}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.body}>{message}</Text>
          <View style={styles.buttons}>
            <TouchableOpacity style={[styles.cancelButton, isDanger && styles.cancelDanger]} onPress={onCancel}>
              <Text style={[styles.cancelText, isDanger && styles.cancelDangerText]}>{cancelText}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.confirmButton, isDanger && styles.confirmDanger]} onPress={() => { onConfirm(); onCancel(); }}>
              <Text style={[styles.confirmText, isDanger && styles.confirmDangerText]}>{confirmText}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 16,
    padding: 24,
    width: '88%',
    maxWidth: 360,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#f1f5f9', marginBottom: 8 },
  body: { fontSize: 14, color: '#94a3b8', lineHeight: 1.5, marginBottom: 20 },
  buttons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 8 },
  cancelButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  confirmDanger: { backgroundColor: '#dc2626' },
  confirmDangerText: { color: '#fff' },
  cancelDanger: { backgroundColor: '#333' },
  cancelText: { fontSize: 14, fontWeight: '600', color: '#cbd5e1' },
  cancelDangerText: { color: '#fca5a5' },
  confirmButton: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#ef4444' },
  confirmText: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
});
