<script setup lang="ts">
  import { useTranslation } from 'i18next-vue';
  import { DomainDetailData } from '@project/api-types';

  import { paths } from 'modules/paths';
  import { formatDate } from 'modules/domain';

  import Grid from 'components/common/Grid.vue';
  import Link from 'components/common/Link.vue';
  import Button from 'components/buttons/Button.vue';
  import DataBox from 'components/common/data-box/DataBox.vue';
  import TextOverflow from 'components/common/TextOverflow.vue';
  import DataBoxItem from 'components/common/data-box/DataBoxItem.vue';
  import DataBoxGroup from 'components/common/data-box/DataBoxGroup.vue';
  import DomainDetailFlags from 'components/domain/DomainDetailFlags.vue';
  import DomainDetailEvents from 'components/domain/DomainDetailEvents.vue';
  import DomainDetailContact from 'components/domain/DomainDetailContact.vue';

  const { t } = useTranslation();

  const props = defineProps<{
    readonly data: DomainDetailData;
    readonly verbose?: boolean;
  }>();

  const showSecret = (): void => {
    window.alert('secret password');
  };
</script>

<template>
  <Grid :gap="3" direction="vertical" :xxl-gap="5" xxl-direction="horizontal">
    <Grid :gap="3" :xxl-flex="2" direction="vertical">
      <DataBox>
        <DataBoxGroup>
          <DataBoxItem :label="t('domainDetail.authInfo')">
            <Button :text="t('domainDetail.showSecret')" @click="showSecret" />
          </DataBoxItem>

          <DataBoxItem :label="t('domainDetail.expirationDate')">
            {{ formatDate(props.data.expires_at) }}
          </DataBoxItem>
        </DataBoxGroup>
      </DataBox>

      <DomainDetailEvents :data="data.events" />
      <DomainDetailFlags :data="data.state_flags" :verbose="props.verbose" />
    </Grid>

    <Grid :gap="3" :xxl-flex="1" direction="vertical">
      <DomainDetailContact
        :label="t('domainDetail.sections.owner')"
        :data="props.data.owner"
      />

      <DataBox
        v-if="!props.verbose"
        :label="t('domainDetail.sections.contacts')"
      >
        <DataBoxGroup>
          <DataBoxItem
            v-for="contact in props.data.administrative_contacts"
            :key="contact.handle"
            :label="contact.name"
          >
            <Link :href="paths.CONTACT(contact.handle)">
              {{ contact.handle }}
            </Link>
          </DataBoxItem>
        </DataBoxGroup>
      </DataBox>

      <template v-if="props.verbose">
        <DomainDetailContact
          v-for="contact in props.data.administrative_contacts"
          :key="contact.handle"
          :label="t('domainDetail.sections.contact')"
          :data="contact"
        />
      </template>

      <DataBox :label="t('domainDetail.sections.nsset')">
        <DataBoxGroup>
          <DataBoxItem :label="t('domainDetail.nsSet.handle')">
            <Link :href="paths.CONTACT(props.data.nsset.handle)">
              {{ props.data.nsset.handle }}
            </Link>
          </DataBoxItem>

          <DataBoxItem :label="t('domainDetail.nsSet.registrar')">
            <Link :href="paths.REGISTRAR(props.data.nsset.registrar)">
              {{ props.data.nsset.registrar }}
            </Link>
          </DataBoxItem>

          <DataBoxItem :label="t('domainDetail.nsSet.dns')">
            <div v-for="dns in props.data.nsset.dns" :key="dns.name">
              {{ dns.name }} ({{ dns.ip_address }})
            </div>
          </DataBoxItem>
        </DataBoxGroup>
      </DataBox>

      <DataBox :label="t('domainDetail.sections.keyset')">
        <DataBoxGroup>
          <DataBoxItem :label="t('domainDetail.keySet.handle')">
            <Link :href="paths.CONTACT(props.data.keyset.handle)">
              {{ props.data.keyset.handle }}
            </Link>
          </DataBoxItem>

          <DataBoxItem :label="t('domainDetail.keySet.registrar')">
            <Link :href="paths.REGISTRAR(props.data.keyset.registrar)">
              {{ props.data.keyset.registrar }}
            </Link>
          </DataBoxItem>

          <DataBoxItem :label="t('domainDetail.keySet.dnsKeys')">
            <TextOverflow
              v-for="key in props.data.keyset.dns_keys"
              :key="key"
              :title="key"
            >
              {{ key }}
            </TextOverflow>
          </DataBoxItem>
        </DataBoxGroup>
      </DataBox>
    </Grid>
  </Grid>
</template>
