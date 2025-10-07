import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const ProfileDetails = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Profile</Text>
      </View>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Image
          source={require('../../assets/images/asa.png')}
          style={styles.profileImage}
        />
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.info}>Email: johndoe@example.com</Text>
        <Text style={styles.info}>Member since 2023</Text>
      </ScrollView>
    </View>
  );
};

export default ProfileDetails;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fefaf5' },
  header: { paddingTop: 70, paddingBottom: 20, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#DA7807' },
  scrollContainer: { alignItems: 'center', padding: 20 },
  profileImage: { width: 120, height: 120, borderRadius: 60, marginBottom: 15, borderWidth: 3, borderColor: '#DA7807' },
  name: { fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  info: { fontSize: 14, color: '#666', marginBottom: 5 },
});
