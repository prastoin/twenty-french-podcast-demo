import { CoreApiClient } from 'twenty-client-sdk/core';

export const findOrCreateCompany = async ({
  name,
  domain,
}: {
  name: string;
  domain: string | null;
}): Promise<string> => {
  const client = new CoreApiClient();

  const { companies } = await client.query({
    companies: {
      __args: {
        filter: {
          or: [
            { name: { ilike: name } },
            ...(domain !== null
              ? [{ domainName: { primaryLinkUrl: { ilike: `%${domain}%` } } }]
              : []),
          ],
        },
        first: 1,
      },
      edges: { node: { id: true } },
    },
  });

  const existingCompanyId = companies?.edges[0]?.node.id;

  if (existingCompanyId !== undefined) {
    return existingCompanyId;
  }

  const { createCompany } = await client.mutation({
    createCompany: {
      __args: {
        data: {
          name,
          ...(domain !== null
            ? { domainName: { primaryLinkUrl: `https://${domain}` } }
            : {}),
        },
      },
      id: true,
    },
  });

  if (createCompany === undefined || createCompany === null) {
    throw new Error(`Could not create company ${name}`);
  }

  return createCompany.id;
};
