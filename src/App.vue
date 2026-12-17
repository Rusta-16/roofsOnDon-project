<script setup>
import { ref } from 'vue'
import CallbackForm from './components/CallbackForm.vue';
import CatalogSection from './components/CatalogSection.vue';
import ServicesSection from './components/ServicesSection.vue';
import StartPage from './components/StartPage.vue';
import Header from './components/ui/Header.vue'
import Footer from './components/ui/Footer.vue'

const selectedMaterial = ref('')

</script>

<template>
    <header>
        <Header />
    </header>
    <main>
        <StartPage />
        <CatalogSection @select="selectedMaterial = $event" />
        <ServicesSection />
        <CallbackForm :selected-material="selectedMaterial" />
    </main>
    <footer>
        <Footer />
    </footer>
</template>

<style scoped></style>
