<script setup lang="ts">
import CommercialSection from '@/components/home/CommercialSection.vue'
import FaqSection from '@/components/home/FaqSection.vue'
import HomeHero from '@/components/home/HomeHero.vue'
import PaymentsSection from '@/components/home/PaymentsSection.vue'
import UrbanPlanningSection from '@/components/home/UrbanPlanningSection.vue'

defineOptions({ name: 'HomeIndexPage' })
</script>

<template>
  <div>
    <HomeHero />
    <UrbanPlanningSection />
    <CommercialSection />
    <PaymentsSection />
    <FaqSection />
  </div>
</template>
