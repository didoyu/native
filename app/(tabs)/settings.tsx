import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Profile = () => {
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  const handleLogout = () => {
    router.replace('/login');
  };

  return (
    <View style={styles.container}>
      {/* Fixed Top Section */}
      <View style={styles.headerContainer}>
        <Text style={styles.profileText}>Account Profile</Text>

        {/* Profile Image */}
        <View style={styles.imageContainer}>
          <Image
            source={require('../../assets/images/asa.png')}
            style={styles.profileImage}
          />
        </View>

        {/* Profile Name */}
        <Text style={styles.nameText}>John Doe</Text>

        {/* Bio Section */}
        <Text style={styles.bioText}>
          Passionate about pottery and design. Member since 2023.
        </Text>
      </View>

      {/* Scrollable Section */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Account Settings Section */}
        <Text style={styles.sectionLabel}>Account Settings</Text>
        <View style={styles.buttonContainer}>
          {/* My Profile */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => handleNavigation('/profile/profileDetails')}
          >
            <View style={styles.optionRow}>
              <FontAwesome name="user" size={20} color="#DA7807" style={styles.iconLeft} />
              <Text style={styles.optionText}>My Profile</Text>
              <FontAwesome name="chevron-right" size={16} color="#888" style={styles.iconRight} />
            </View>
          </TouchableOpacity>

          {/* Address Management */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => handleNavigation('/profile/addressManagement')}
          >
            <View style={styles.optionRow}>
              <FontAwesome name="map-marker" size={20} color="#DA7807" style={styles.iconLeft} />
              <Text style={styles.optionText}>Address Management</Text>
              <FontAwesome name="chevron-right" size={16} color="#888" style={styles.iconRight} />
            </View>
          </TouchableOpacity>
        </View>

        {/* App Preferences Section */}
        <Text style={styles.sectionLabel}>App Preferences</Text>
        <View style={styles.buttonContainer}>
          {/* App Settings */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => handleNavigation('/profile/appSettings')}
          >
            <View style={styles.optionRow}>
              <FontAwesome name="cog" size={20} color="#DA7807" style={styles.iconLeft} />
              <Text style={styles.optionText}>App Settings</Text>
              <FontAwesome name="chevron-right" size={16} color="#888" style={styles.iconRight} />
            </View>
          </TouchableOpacity>

          {/* Dark Mode Toggle */}
          <TouchableOpacity style={styles.optionBox}>
            <View style={styles.optionRow}>
              <FontAwesome name="moon-o" size={20} color="#DA7807" style={styles.iconLeft} />
              <Text style={styles.optionText}>Dark Mode</Text>
              <FontAwesome name="toggle-on" size={24} color="#DA7807" style={styles.iconRight} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Info & Support Section */}
        <Text style={styles.sectionLabel}>Information</Text>
        <View style={styles.buttonContainer}>
          {/* About App */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => handleNavigation('/profile/aboutApp')}
          >
            <View style={styles.optionRow}>
              <FontAwesome name="info-circle" size={20} color="#DA7807" style={styles.iconLeft} />
              <Text style={styles.optionText}>About This App</Text>
              <FontAwesome name="chevron-right" size={16} color="#888" style={styles.iconRight} />
            </View>
          </TouchableOpacity>

          {/* Help & Support */}
          <TouchableOpacity
            style={styles.optionBox}
            onPress={() => handleNavigation('/profile/helpSupport')}
          >
            <View style={styles.optionRow}>
              <FontAwesome name="question-circle" size={20} color="#DA7807" style={styles.iconLeft} />
              <Text style={styles.optionText}>Help & Support</Text>
              <FontAwesome name="chevron-right" size={16} color="#888" style={styles.iconRight} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={[styles.optionBox, styles.logoutBox]}
          onPress={handleLogout}
        >
          <View style={styles.optionRow}>
            <FontAwesome name="sign-out" size={20} color="white" style={styles.iconLeft} />
            <Text style={[styles.optionText, styles.logoutText]}>Log Out</Text>
            <FontAwesome name="chevron-right" size={16} color="white" style={styles.iconRight} />
          </View>
        </TouchableOpacity>

        {/* App Version Footer */}
        <Text style={styles.versionText}>App Version 1.0.0</Text>
      </ScrollView>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefaf5', // updated to match Food.tsx
  },
  headerContainer: {
    alignItems: 'center',
    paddingTop: 60, // matches Food.tsx spacing
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  profileText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#DA7807',
    marginBottom: 20,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#DA7807',
  },
  nameText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  bioText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 30,
  },
  scrollArea: {
    flex: 1,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 20,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#DA7807',
    alignSelf: 'flex-start',
    marginLeft: '5%',
    marginBottom: 10,
    marginTop: 10,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  optionBox: {
    width: '90%',
    backgroundColor: '#fff', // lighter card to contrast bg
    borderRadius: 15,
    paddingVertical: 16,
    paddingHorizontal: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 2,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconLeft: {
    marginRight: 15,
  },
  iconRight: {
    marginLeft: 'auto',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  logoutBox: {
    backgroundColor: '#ff4d4d',
    borderColor: '#ff4d4d',
    marginTop: 20,
  },
  logoutText: {
    color: 'white',
  },
  versionText: {
    color: '#aaa',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 30,
  },
});
