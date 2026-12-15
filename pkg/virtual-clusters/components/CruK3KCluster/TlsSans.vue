<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import { _CREATE, _VIEW } from '@shell/config/query-params';
import ArrayList from '@shell/components/form/ArrayList.vue';
import { Banner } from '@components/Banner';
import { useReportInvalidToSection } from '@components/RcSection';
import { RcContentGroup } from '@components/Layout';

type TlsSansRule = (value: string[]) => string | null | undefined;

const props = withDefaults(defineProps<{
  value?: string[];
  mode?: string;
  rules?: TlsSansRule[];
}>(), {
  value: () => [],
  mode:  _CREATE,
  rules: () => [],
});

const emit = defineEmits<{
  'update:value': [value: string[]];
}>();

const store = useStore();
const t = (key: string) => store.getters['i18n/t'](key);

// shown above the list instead of on each row, because the error is about the list as a whole
const errorMessage = computed(() => (props.mode === _VIEW ? '' : props.rules.map((rule) => rule(props.value)).filter(Boolean).join(', ')));

useReportInvalidToSection(computed(() => !!errorMessage.value));
</script>

<template>
  <RcContentGroup>
    <Banner
      v-if="errorMessage"
      color="error"
      :label="errorMessage"
      data-testid="k3k-tls-sans-error"
    />
    <div class="k3k-input-row">
      <ArrayList
        :value="value"
        :protip="false"
        :mode="mode"
        :initial-empty-row="true"
        :required="rules.length > 0"
        :title="t('k3k.tlsSANs.label')"
        :value-placeholder="t('k3k.tlsSANs.placeholder')"
        :add-label="t('k3k.tlsSANs.addLabel')"
        add-icon="icon-plus"
        use-rc-button
        @update:value="emit('update:value', $event)"
      />
    </div>
  </RcContentGroup>
</template>
