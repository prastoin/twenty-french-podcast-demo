import { CoreApiClient } from 'twenty-client-sdk/core';

import { splitFullName } from 'src/utils/split-full-name.util';

// Existing people keep their data; only empty job title / company get filled in.
export const findOrCreatePerson = async ({
  fullName,
  jobTitle,
  companyId,
}: {
  fullName: string;
  jobTitle: string | null;
  companyId: string | null;
}): Promise<string> => {
  const client = new CoreApiClient();
  const { firstName, lastName } = splitFullName(fullName);

  const { people } = await client.query({
    people: {
      __args: {
        filter: {
          name: {
            firstName: { ilike: firstName },
            lastName: { ilike: lastName },
          },
        },
        first: 1,
      },
      edges: { node: { id: true, jobTitle: true, companyId: true } },
    },
  });

  const existingPerson = people?.edges[0]?.node;

  if (existingPerson !== undefined) {
    const missingData = {
      ...(!existingPerson.jobTitle && jobTitle !== null ? { jobTitle } : {}),
      ...(!existingPerson.companyId && companyId !== null ? { companyId } : {}),
    };

    if (Object.keys(missingData).length > 0) {
      await client.mutation({
        updatePerson: {
          __args: { id: existingPerson.id, data: missingData },
          id: true,
        },
      });
    }

    return existingPerson.id;
  }

  const { createPerson } = await client.mutation({
    createPerson: {
      __args: {
        data: {
          name: { firstName, lastName },
          ...(jobTitle !== null ? { jobTitle } : {}),
          ...(companyId !== null ? { companyId } : {}),
        },
      },
      id: true,
    },
  });

  if (createPerson === undefined || createPerson === null) {
    throw new Error(`Could not create person ${fullName}`);
  }

  return createPerson.id;
};
