import z from 'zod';

const dnsSchema = z
  .object({
    name: z.string(),
    ip_address: z.string(),
  })
  .readonly();

const publishSchema = z
  .object({
    organization: z.boolean(),
    name: z.boolean(),
  })
  .readonly();

const contactSchema = z
  .object({
    handle: z.string(),
    organization: z.string(),
    name: z.string(),
    publish: publishSchema,
  })
  .readonly();

const eventSchema = z
  .object({
    timestamp: z.string(),
    registrar_handle: z.string(),
  })

  .readonly();

const stateFlagSchema = z
  .object({
    name: z.string(),
    active: z.boolean(),
    description: z.string(),
  })

  .readonly();

export const domainDetailSchema = z
  .object({
    fqdn: z.string(),
    nsset: z.object({
      handle: z.string(),
      registrar: z.string(),
      dns: z.array(dnsSchema),
    }),
    keyset: z.object({
      handle: z.string(),
      registrar: z.string(),
      dns_keys: z.array(z.string()),
    }),
    owner: z.object({
      handle: z.string(),
      organization: z.string(),
      name: z.string(),
      publish: publishSchema,
    }),
    sponsoring_registrar: z.string(),
    administrative_contacts: z.array(contactSchema),
    expires_at: z.string(),
    events: z.object({
      registered: eventSchema.nullable(),
      transferred: eventSchema.nullable(),
      updated: eventSchema.nullable(),
      unregistered: eventSchema.nullable(),
    }),
    state_flags: z.object({
      flags: z.array(stateFlagSchema),
      groups: z.array(z.array(z.string())),
    }),
  })
  .readonly();

export type DnsData = z.infer<typeof dnsSchema>;
export type EventData = z.infer<typeof eventSchema>;
export type StateFlag = z.infer<typeof stateFlagSchema>;
export type PublishData = z.infer<typeof publishSchema>;
export type ContactData = z.infer<typeof contactSchema>;
export type DomainDetailData = z.infer<typeof domainDetailSchema>;
