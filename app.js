import React, { useState } from 'react';
import { View, ScrollView, Text, Button, StyleSheet } from 'react-native';

export default function App() {
  const [tab, setTab] = useState('primary');

  const sections = [
    { id: 'primary', name: 'Primary Survey' },
    { id: 'secondary', name: 'Secondary Survey' },
    { id: 'nursing', name: 'Nursing Process' },
    { id: 'disaster', name: 'Disaster Management' },
    { id: 'triads', name: 'Trauma Triads' },
    { id: 'codes', name: 'Emergency Codes' },
    { id: 'ipsg', name: 'IPSG' },
    { id: 'infection', name: 'Infection Control' },
    { id: 'ventilation', name: 'Mechanical Ventilation' },
    { id: 'pain', name: 'Pain & ESI' },
    { id: 'burns', name: 'Burns' },
    { id: 'gcs', name: 'Glasgow Coma Scale' },
    { id: 'stroke', name: 'Stroke Scales' },
    { id: 'pediatric', name: 'Pediatrics' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Dewy Trauma Guide (DTG)</Text>

      {/* Navigation Buttons */}
      <ScrollView horizontal style={styles.nav} contentContainerStyle={{paddingHorizontal:10}}>
        {sections.map(section => (
          <View key={section.id} style={styles.navButton}>
            <Button title={section.name} onPress={() => setTab(section.id)} />
          </View>
        ))}
      </ScrollView>

      {/* Content Area */}
      <View style={styles.content}>
        {tab === 'primary' && (
          <Text style={styles.sectionText}>
            Primary Survey: Airway, Breathing, Circulation, Disability, Exposure (ABCDE)
          </Text>
        )}
        {tab === 'secondary' && (
          <Text style={styles.sectionText}>
            Secondary Survey: Head-to-toe assessment, vitals, history, focused exams.
          </Text>
        )}
        {tab === 'nursing' && (
          <Text style={styles.sectionText}>
            Nursing Process: Assessment, Diagnosis, Planning, Implementation, Evaluation.
          </Text>
        )}
        {tab === 'disaster' && (
          <Text style={styles.sectionText}>
            Disaster Management: Triage, mass casualty, resource allocation.
          </Text>
        )}
        {tab === 'triads' && (
          <Text style={styles.sectionText}>
            Trauma Triads: Hypothermia, Acidosis, Coagulopathy.
          </Text>
        )}
        {tab === 'codes' && (
          <Text style={styles.sectionText}>
            Emergency Codes: Red (Code Red), Blue (Cardiac Arrest), etc.
          </Text>
        )}
        {tab === 'ipsg' && (
          <Text style={styles.sectionText}>
            IPSG: International Patient Safety Goals – identification, communication, medication safety.
          </Text>
        )}
        {tab === 'infection' && (
          <Text style={styles.sectionText}>
            Infection Control: Hand hygiene, PPE, isolation precautions.
          </Text>
        )}
        {tab === 'ventilation' && (
          <Text style={styles.sectionText}>
            Mechanical Ventilation: Indications, settings, monitoring, complications.
          </Text>
        )}
        {tab === 'pain' && (
          <Text style={styles.sectionText}>
            Pain & ESI: Pain assessment, triage ESI levels, management.
          </Text>
        )}
        {tab === 'burns' && (
          <Text style={styles.sectionText}>
            Burns: Rule of Nines, fluid resuscitation, wound care.
          </Text>
        )}
        {tab === 'gcs' && (
          <Text style={styles.sectionText}>
            Glasgow Coma Scale (GCS): Eye, Verbal, Motor response. Score interpretation: Mild 13-15, Moderate 9-12, Severe ≤8.
          </Text>
        )}
        {tab === 'stroke' && (
          <Text style={styles.sectionText}>
            Stroke Scales: BEFAST (Balance, Eyes, Face, Arms, Speech, Time), NIHSS quick reference.
          </Text>
        )}
        {tab === 'pediatric' && (
          <Text style={styles.sectionText}>
            Pediatrics: Pediatric vital signs by age, assessment triangle, common emergencies (seizure, asthma, anaphylaxis), Broselow tape dosing.
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff5f0' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  nav: { marginBottom: 10 },
  navButton: { marginRight: 10 },
  content: { padding: 10, backgroundColor: '#fff', borderRadius: 8 },
  sectionText: { fontSize: 16, marginBottom: 10, lineHeight: 22 }
});