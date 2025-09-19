<template>
  <div class="container mt-5">
    <div class="row">
      <div class="col-md-8 offset-md-2">
        <div class="card">
          <div class="card-header bg-danger text-white">
            <h2 class="mb-0">Logout Page</h2>
          </div>
          <div class="card-body text-center">
            <h4>Are you sure you want to logout?</h4>
            <p class="text-muted">You are currently logged in as: <strong>{{ currentUserEmail }}</strong></p>
            
            <div class="mt-4">
              <button @click="logout" class="btn btn-danger me-3">Confirm Logout</button>
              <button @click="goHome" class="btn btn-secondary">Cancel</button>
            </div>
            
            <div class="mt-4">
              <small class="text-muted">
                Current User Info: {{ currentUserInfo }}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getAuth, signOut } from "firebase/auth";
import { useRouter } from "vue-router";

const router = useRouter();
const auth = getAuth();
const currentUserEmail = ref("");
const currentUserInfo = ref("");

onMounted(() => {
  if (auth.currentUser) {
    currentUserEmail.value = auth.currentUser.email;
    currentUserInfo.value = JSON.stringify({
      uid: auth.currentUser.uid,
      email: auth.currentUser.email,
      emailVerified: auth.currentUser.emailVerified
    });
    console.log("Current user on logout page:", auth.currentUser);
  }
});

const logout = () => {
  signOut(auth)
    .then(() => {
      console.log("User logged out successfully");
      router.push("/login");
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
