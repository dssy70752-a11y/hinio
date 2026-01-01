import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Dynamic Background Elements */}
      <View style={styles.backgroundCircle} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.greeting}>مرحباً بك</Text>
          <Text style={styles.title}>تطبيقك الفاخر</Text>
        </View>

        {/* Main Card (Glassmorphism style) */}
        <View style={styles.glassCard}>
          <View style={styles.cardHeader}>
            <View style={styles.iconPlaceholder} />
            <Text style={styles.cardTitle}>نظرة عامة</Text>
          </View>
          <Text style={styles.cardDescription}>
            هذه الواجهة صممت لتكون بسيطة، أنيقة، وعصرية تماماً كما طلبت.
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionText}>الإحصائيات</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.actionButtonOutline]}>
            <Text style={[styles.actionText, styles.actionTextOutline]}>الإعدادات</Text>
          </TouchableOpacity>
        </View>

        {/* Footer Info */}
        <View style={styles.footer}>
          <View style={styles.divider} />
          <Text style={styles.footerText}>تم التصميم بواسطة Antigravity</Text>
          <Text style={styles.statusBadge}>جاهز للتشغيل</Text>
        </View>
      </ScrollView>

      {/* Experimental Bottom Nav Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}><View style={styles.navDot} /></TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}><View style={styles.navDotActive} /></TouchableOpacity>
        <TouchableOpacity style={styles.navItem}><View style={styles.navDot} /></TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A', // Ultra dark background
  },
  backgroundCircle: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#1A1A1A',
  },
  scrollContent: {
    padding: 24,
    paddingTop: 80,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 40,
  },
  greeting: {
    color: '#888',
    fontSize: 16,
    fontFamily: 'System',
    marginBottom: 4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: 'bold',
    fontFamily: 'System',
    letterSpacing: -1,
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 24,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconPlaceholder: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
  },
  cardTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
  },
  cardDescription: {
    color: '#AAA',
    fontSize: 15,
    lineHeight: 22,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 40,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    height: 54,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  actionText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionTextOutline: {
    color: '#FFF',
  },
  footer: {
    alignItems: 'center',
  },
  divider: {
    width: 40,
    height: 2,
    backgroundColor: '#222',
    marginBottom: 20,
  },
  footerText: {
    color: '#444',
    fontSize: 12,
    marginBottom: 10,
  },
  statusBadge: {
    backgroundColor: 'rgba(0, 255, 100, 0.1)',
    color: '#00FF66',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    height: 64,
    backgroundColor: 'rgba(20, 20, 20, 0.9)',
    borderRadius: 32,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  navItem: {
    padding: 10,
  },
  navDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#333',
  },
  navDotActive: {
    width: 20,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFF',
  },
});
