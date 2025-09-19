<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-8 offset-md-2">
        <div class="card">
          <div class="card-header bg-success text-white">
            <h2 class="mb-0">🔐 Protected Dashboard</h2>
          </div>
          <div class="card-body">
            <h4>Welcome to your Dashboard!</h4>
            <p class="text-muted">This page is only accessible to authenticated users.</p>
            
            <div class="mt-4">
              <h5>Current User Information:</h5>
              <div class="alert alert-info">
                <strong>Email:</strong> {{ currentUser?.email || 'Not available' }}<br>
                <strong>UID:</strong> {{ currentUser?.uid || 'Not available' }}<br>
                <strong>Email Verified:</strong> {{ currentUser?.emailVerified ? 'Yes' : 'No' }}
              </div>
            </div>
            
            <div class="mt-4">
              <button @click="logout" class="btn btn-danger">Logout</button>
              <button @click="goHome" class="btn btn-secondary ms-2">Go to Home</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import { useRouter } from "vue-router";

const router = useRouter();
const auth = getAuth();
const currentUser = ref(null);

onMounted(() => {
  // Check if user is authenticated
  onAuthStateChanged(auth, (user) => {
    if (user) {
      currentUser.value = user;
      console.log("Dashboard - Current user:", user);
    } else {
      // User is not authenticated, redirect to login
      router.push("/firebase-signin");
    }
  });
});

const logout = () => {
  signOut(auth)
    .then(() => {
      console.log("User logged out successfully");
      router.push("/firebase-signin");
    })
    .catch((error) => {
      console.log("Logout error:", error);
    });
};

const goHome = () => {
  router.push("/");
};
</script>

<style scoped>
.card {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
</style>
